# Changed — Bundle Modifications Report (Part 042 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `42 / 106` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 041](part-041.md) · [Part 043 →](part-043.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 8. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L219-L260` → after: `L88-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L88-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L88-L105) · [Before (L219-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L219-L260)

```diff
-       let {
-         value: JI,
-         ariaLabel: iI,
-         onSave: rI
-       } = II;
-       const mI = (0, pI.useRef)(null),
-         EI = (0, pI.useRef)({
-           value: JI,
-           onSave: rI
-         });
-       EI.current = {
-         value: JI,
-         onSave: rI
-       };
-       const gI = (0, pI.useRef)(null),
-         wI = (0, pI.useRef)(!1),
- ... (26 more removed lines; see GitHub link above)
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const MO = DO ? function(OO, DO, MO) {
+         const TO = zO.findIndex((TO => {
+           let [SO, HO, IO] = TO;
+           return SO === OO && HO === DO && IO === MO
+         }));
+         return TO < 0 ? 0 : 1 << TO
+       }(DO[0], DO[1], DO[2]) : 0;
+       return "maker" === OO ? {
+         kind: OO,
+         faces: MO
+       } : "user" === OO ? {
+         kind: OO,
+         faces: EO & ~MO
+       } : {
+         kind: OO,
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L264-L278` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L109) · [Before (L264-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L264-L278)

```diff
-       let {
-         manage: JI
-       } = II;
-       const {
-         lobbyName: iI,
-         shownLobbyName: pI
-       } = (0, EI.n)("connectedGame");
-       return JI.state.you.canSetVisibility && null !== iI ? (0, NI.jsx)(jI, {
-         manage: JI,
-         lobbyName: iI,
-         worldCode: null !== pI && void 0 !== pI ? pI : iI
-       }, iI) : (0, NI.jsx)(oI, {
-         manage: JI,
-         lobbyName: null !== iI && void 0 !== iI ? iI : ""
-       })
+       return "pipe" === OO || "tank" === OO || "maker" === OO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L281-L282` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L112-L113) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L281-L282)

```diff
-     function GI(II) {
-       return II.map((II => II.toLowerCase())).sort().join(",")
+     function XO(OO, DO, MO) {
+       return 0 !== (OO.faces & 1 << MO) && 0 !== (DO.faces & 1 << (1 ^ MO)) && (xO(OO.kind) || xO(DO.kind))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L285-L424` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L170-L171) · [Before (L285-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L285-L424)

```diff
-     function jI(II) {
-       var JI;
-       let {
-         manage: iI,
-         lobbyName: EI,
-         worldCode: kI
-       } = II;
-       const {
-         t: HI
-       } = (0, mI.D)(), {
-         settings: qI,
-         loading: hI,
-         change: ZI,
-         retry: KI,
-         refresh: yI
-       } = (0, eI.l)(EI), cI = (0, gI.l)(), {
- ... (124 more removed lines; see GitHub link above)
+     function CO(OO, DO) {
+       return 1e3 * (null !== DO && void 0 !== DO ? DO : 0) / OO.opMs
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L428-L495` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L175-L177) · [Before (L428-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L428-L495)

```diff
-       var JI;
-       let {
-         manage: iI,
-         lobbyName: pI
-       } = II;
-       const {
-         t: rI
-       } = (0, mI.D)(), {
-         state: EI
-       } = iI, gI = (0, HI.d)(), uI = null !== (JI = EI.whitelist) && void 0 !== JI ? JI : [];
-       return (0, NI.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, NI.jsxs)(FI.c, {
-           className: "LobbyManageBox",
-           children: [(0, NI.jsx)(MI.e, {
-             label: rI("worldSocial:whoCanJoin")
- ... (52 more removed lines; see GitHub link above)
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const MO = CO(wO["Coolant Mixer"], LO) * DO;
+       return OO <= 0 ? 0 : Math.ceil(OO / MO - 1e-9)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L498` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L182) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L498)

```diff
-   45199: (II, JI, iI) => {
+   45589: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L500-L502` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L184-L185) · [Before (L500-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L500-L502)

```diff
-       c: () => eI,
-       f: () => kI,
-       i: () => PI
+       e: () => qO,
+       h: () => hO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L504-L512` → after: `L187-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L187-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L187-L205) · [Before (L504-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L504-L512)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
-       mI = iI.n(rI),
-       EI = iI(1566),
-       gI = iI(2640),
-       wI = iI(2346),
-       MI = iI(5605),
-       uI = iI(1908),
-       xI = iI(1453);
+     var TO = MO(9579),
+       SO = MO(9611);
+     const HO = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1],
+       [0, 1, 0],
+       [0, -1, 0]
+     ];
+     var IO = MO(9626),
+       uO = MO(45436),
+       kO = MO(9620);
+     const aO = {
+       1: [0, -1],
+       2: [-1, 0],
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L515-L525` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L208-L209) · [Before (L515-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L515-L525)

```diff
-       let {
-         status: JI
-       } = II;
-       return (0, xI.jsx)("span", {
-         className: mI()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !JI.ok
-         }),
-         children: (0, xI.jsx)(gI.c, {
-           text: JI.text
-         })
-       })
+       let [DO, MO] = OO;
+       return [-MO, DO]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L528-L565` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L212-L213) · [Before (L528-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L528-L565)

```diff
-     function eI(II) {
-       let {
-         names: JI,
-         cap: iI,
-         filterFrom: rI,
-         moreLabel: mI,
-         reveal: gI = null,
-         renderRow: kI
-       } = II;
-       const {
-         t: eI
-       } = (0, EI.D)(), [PI, DI] = (0, pI.useState)(!1), [LI, XI] = (0, pI.useState)(""), HI = PI || null !== gI && JI.indexOf(gI) >= iI, qI = (HI || JI.length <= iI) && null !== rI && JI.length > rI, hI = LI.trim().toLowerCase();
-       let ZI = HI ? JI : JI.slice(0, iI);
-       return qI && "" !== hI && (ZI = ZI.filter((II => II.toLowerCase().includes(hI)))), (0, xI.jsxs)(xI.Fragment, {
-         children: [qI && (0, xI.jsx)(wI.e, {
-           className: "LobbyManageFilter",
- ... (22 more removed lines; see GitHub link above)
+     function LO(OO, DO) {
+       return OO[0] === DO[0] && OO[1] === DO[1]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L569-L615` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L245-L246) · [Before (L569-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L569-L615)

```diff
-       let {
-         value: JI,
-         placeholder: iI,
-         ariaLabel: rI,
-         maxLength: EI,
-         wide: gI = !1,
-         onSave: MI
-       } = II;
-       const uI = (0, pI.useRef)(null),
-         [kI, eI] = (0, pI.useState)(0),
-         PI = (0, pI.useRef)(!0),
-         DI = (0, pI.useRef)(null),
-         LI = (0, pI.useRef)({
-           value: JI,
-           onSave: MI
-         });
- ... (31 more removed lines; see GitHub link above)
+       var DO, MO;
+       return null !== (DO = null === (MO = TO.j[OO]) || void 0 === MO ? void 0 : MO.meta.rootName) && void 0 !== DO ? DO : ""
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L649-L853` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L250) · [Before (L649-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L649-L853)

```diff
-       var JI, iI, mI, EI;
-       let {
-         name: yI,
-         place: cI,
-         openedIn: nI,
-         isYou: CI,
-         manage: FI,
-         hiddenNames: NI,
-         zIndex: AI
-       } = II;
-       const {
-         t: VI,
-         selectedLanguage: bI
-       } = (0, rI.D)(), [WI, GI] = (0, pI.useState)(null), {
-         state: jI
-       } = FI, oI = `player:${yI}`, fI = (0, MI.g)(cI, null !== jI.gamemodes), sI = FI.statusOf(oI), tI = FI.isPending(oI), SI = (0, XI.d)(), TI = Date.now(), dI = II => {
- ... (189 more removed lines; see GitHub link above)
+       return KO(OO) === EO.f && (0, EO.P)(TO.j[OO].name)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L855-L858` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L252-L259) · [Before (L855-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L855-L858)

```diff
-     var cI = iI(5701);
-     const nI = 5,
-       CI = 20,
-       FI = 20;
+     var sO = MO(9617),
+       AO = MO(9639);
+     const RO = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L861-L983` → after: `L262-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L262-L267) · [Before (L861-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L861-L983)

```diff
-       var JI, iI, uI, xI;
-       let {
-         manage: kI,
-         focusRequest: eI,
-         onFocused: PI
-       } = II;
-       const {
-         t: DI
-       } = (0, rI.D)(), LI = (0, mI.n)("players"), XI = (0, mI.n)("hiddenPlayerNames"), HI = (0, pI.useRef)(null), {
-         state: ZI
-       } = kI, KI = null === LI.localId ? null : null !== (JI = null === (iI = LI.byId[LI.localId]) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : null, [NI] = (0, pI.useState)((() => (0, MI.s)(ZI, KI))), AI = (0, MI.m)(NI, ZI, KI), [VI, bI] = (0, pI.useState)(!1), W … [truncated]
-       (0, pI.useEffect)((() => {
-         var II, JI;
-         if (null === eI) return;
-         const iI = null === (II = HI.current) || void 0 === II ? void 0 : II.querySelector(`[data-lobby-manage-row="${CSS.escape(eI.name)}"]`);
-         null === iI || void 0 === iI || iI.scrollIntoView({
- ... (107 more removed lines; see GitHub link above)
+       var DO, MO;
+       const SO = null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.meta;
+       return (null === SO || void 0 === SO ? void 0 : SO.rootName) !== AO.n ? null : {
+         rot: null !== (MO = SO.rot) && void 0 !== MO ? MO : 1,
+         half: (0, AO.f)(SO.rootName, SO.metaStr)
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L985-L1007` → after: `L269-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L269-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L269-L278) · [Before (L985-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L985-L1007)

```diff
-   },
-   45215: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => KI
-     });
-     var pI = iI(66),
-       rI = iI(1566),
-       mI = iI(2734),
-       EI = iI(2048),
-       gI = iI(5605),
-       wI = iI(42649),
-       MI = iI(9932),
-       uI = iI(1868),
-       xI = iI(2008),
-       kI = iI(5349),
-       eI = iI(2346),
- ... (7 more removed lines; see GitHub link above)
+ 
+     function eO(OO, DO, MO, TO) {
+       return jO(OO(DO, MO, TO))
+     }
+ 
+     function yO(OO, DO) {
+       return null !== DO ? (0, AO.e)(AO.n, OO, DO) : 1 === OO ? AO.n : `${AO.n}|meta|rot${OO}`
+     }
+ 
+     function iO(OO, DO, MO, TO, SO) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1009-L1015` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L280-L281) · [Before (L1009-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1009-L1015)

```diff
-         rule: iI,
-         value: pI,
-         status: mI,
-         pending: EI,
-         hiddenNames: gI,
-         swI: wI,
-         onAction: eI
+         rot: HO,
+         half: IO
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1017-L1115` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L283-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L283-L288) · [Before (L1017-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1017-L1115)

```diff
-       const {
-         t: PI
-       } = (0, rI.D)(), qI = II => wI(iI, II), ZI = (II, JI) => {
-         eI(iI, II, JI)
-       }, KI = (0, DI.c)(PI, iI.label, gI), yI = iI.info ? (0, DI.c)(PI, iI.info, gI) : void 0, cI = iI.placeholder ? (0, DI.c)(PI, iI.placeholder, gI) : void 0, nI = (null !== (JI = iI.options) && void 0 !== JI ? JI : []).map((II => ({
-         value: II.value,
-         label: (0, DI.c)(PI, II.label, gI)
-       }))), CI = Math.max(0, ...nI.map((II => function(II) {
-         let JI = 0;
-         for (const iI of II) JI += HI.test(iI) ? 2 : 1;
-         return JI
-       }(II.label)))), FI = mI && (0, XI.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, XI.jsx)(LI.f, {
-           status: mI
-         })
- ... (83 more removed lines; see GitHub link above)
+       const [uO, kO] = (0, AO.j)(HO, IO), aO = eO(OO, DO + uO, MO, TO + kO);
+       return null !== aO && aO.rot === HO && aO.half === AO.q[IO]
+     }
+     var YO = MO(9698);
+     var WO = MO(45597),
+       fO = MO(6126);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1118-L1122` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L291-L292) · [Before (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1118-L1122)

```diff
-       let {
-         names: JI,
-         pending: iI,
-         onAction: mI
-       } = II;
+       const DO = TO.j[OO];
+       if (void 0 === DO || 0 === OO) return null;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1124-L1167` → after: `L294-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L294-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L294-L304) · [Before (L1124-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1124-L1167)

```diff
-         t: EI
-       } = (0, rI.D)(), gI = (0, pI.useRef)(null), [wI, MI] = (0, pI.useState)(""), uI = () => {
-         const II = wI.trim();
-         "" !== II && (mI(II, "add"), gI.current && (gI.current.value = ""), MI(""))
-       };
-       return (0, XI.jsxs)("div", {
-         className: "LobbyManageNames",
-         children: [JI.map((II => (0, XI.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, XI.jsx)("span", {
-             className: "LobbyManageNameText",
-             children: II
-           }), (0, XI.jsx)(xI.k, {
-             className: "LobbyManageIconButton SmallTextLight",
-             ariaLabel: EI("lobbyManage:removeName", {
-               name: II
- ... (28 more removed lines; see GitHub link above)
+         rootName: MO,
+         rot: SO,
+         open: HO,
+         metaStr: IO
+       } = DO.meta;
+       return "door" !== TO.j[MO].model || MO.startsWith("_") || null === SO || null === HO ? null : {
+         root: MO,
+         rot: SO,
+         open: HO,
+         hingeRight: (0, fO.j)(IO)
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1173-L1174` → after: `L309-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L309-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L309-L312) · [Before (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1173-L1174)

```diff
-         manage: JI,
-         rowsShown: iI
+         root: DO,
+         rot: MO,
+         open: SO,
+         hingeRight: HO
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1176-L1204` → after: `L314-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L314-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L314-L356) · [Before (L1176-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1176-L1204)

```diff
-       const {
-         t: MI
-       } = (0, rI.D)(), uI = (0, mI.n)("hiddenPlayerNames"), {
-         rules: xI
-       } = JI.state, kI = (0, wI.d)(), eI = II => {
-         const JI = kI.get(II.key);
-         return void 0 === JI ? II.value : JI
-       }, PI = (0, ZI.c)(xI, eI), [DI] = (0, pI.useState)((() => (0, ZI.b)(PI).map((II => II.key)))), LI = iI === 1 / 0 ? null : new Set(DI.slice(0, iI)), HI = II => null === LI || LI.has(II.key), {
-         hold: hI
-       } = kI, KI = (0, pI.useCallback)(((II, iI) => {
-         (0, EI.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
-           value: II.key
-         });
-         const pI = JI.send({
-           type: "setRule",
- ... (13 more removed lines; see GitHub link above)
+       return HO ? (0, TO.k)((0, fO.q)(DO, MO, SO)) : 1 !== MO || SO ? (0, TO.k)(`${DO}|meta|rot${MO}|${SO?"open":"closed"}`) : (0, TO.k)(DO)
+     }
+     const dO = [new class {
+       constructor() {
+         this.reshapeOffsets = zO
+       }
+       handles(OO) {
+         var DO;
+         return "Stairs" === (null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.model)
+       }
+       affects(OO) {
+         return this.handles(OO)
+       }
+       shape(OO, DO, MO, SO, HO) {
+         const IO = this.stairsOf(HO),
+           uO = this.cornerAt(OO, DO, MO, SO, IO),
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1206-L1207` → after: `L358-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L358-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L358-L420) · [Before (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1206-L1207)

```diff
-           ...void 0 === pI ? {} : {
-             op: pI
+           zO = this.stairsAt(OO, DO + uO[0], MO, TO + uO[1]);
+         if (null !== zO && zO.half === IO) {
+           const OO = aO[zO.rot];
+           if (gO(uO, OO) && !kO([-OO[0], -OO[1]])) return LO(OO, QO(uO)) ? "outerLeft" : "outerRight"
+         }
+         const EO = this.stairsAt(OO, DO - uO[0], MO, TO - uO[1]);
+         if (null !== EO && EO.half === IO) {
+           const OO = aO[EO.rot];
+           if (gO(uO, OO) && !kO(OO)) return LO(OO, QO(uO)) ? "innerLeft" : "innerRight"
+         }
+         return null
+       }
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = HO, this.rootIds = new Set(SO.h.map((OO => (0, TO.k)(OO))))
+       }
+ ... (47 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1209-L1251` → after: `L422-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L422-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L422-L537) · [Before (L1209-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1209-L1251)

```diff
-         }, `rule:${II.key}`, void 0 === pI ? MI("lobbyManage:setJustNow") : void 0)
-       }), [JI, MI]), cI = II => {
-         const iI = `rule:${II.key}`;
-         return (0, XI.jsx)(qI, {
-           rule: II,
-           value: eI(II),
-           status: JI.statusOf(iI),
-           pending: JI.isPending(iI),
-           hiddenNames: uI,
-           swI: KI,
-           onAction: yI
-         }, II.key)
-       };
-       return (0, XI.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: PI.map((II => {
- ... (27 more removed lines; see GitHub link above)
+           return (0, TO.k)((0, EO.V)(HO, !1))
+         }(OO, DO, MO, SO, kO) : (0, TO.k)((0, EO.G)(uO, kO, function(OO, DO, MO, SO, HO) {
+           const [IO, uO] = EO.c[HO - 1], kO = (HO, IO) => function(OO, DO, MO) {
+             var SO;
+             const HO = null === (SO = TO.j[OO]) || void 0 === SO ? void 0 : SO.meta;
+             if (!HO) return !1;
+             const IO = HO.rootName,
+               uO = wO.has(IO) || UO(OO);
+             if (!uO && !CO.has(IO) && IO !== xO) return !1;
+             const [kO, aO] = EO.c[HO.rot - 1];
+             if (uO && kO === -DO && aO === -MO) return !0;
+             if (CO.has(IO)) return kO === DO && aO === MO;
+             const QO = TO.j[OO].name;
+             return (IO === xO ? (0, EO.R)(QO, kO, aO) : IO === XO ? [(0, EO.J)(QO, kO, aO)] : []).some((OO => {
+               let [TO, SO] = OO;
+               return TO === -DO && SO === -MO
+ ... (100 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1254` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L540) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1254)

```diff
-   45190: (II, JI, iI) => {
+   45597: (OO, DO, MO) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1256-L1257` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L542-L544) · [Before (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1256-L1257)

```diff
-       c: () => mI,
-       f: () => EI
+       e: () => AO,
+       h: () => CO,
+       l: () => wO
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1259-L1260` → after: `L546-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L546-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L546-L554) · [Before (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1259-L1260)

```diff
-     var pI = iI(468),
-       rI = iI(1566);
+     var TO = MO(9579),
+       SO = MO(9601),
+       HO = MO(9671),
+       IO = MO(45603),
+       uO = MO(9661);
+     const kO = (0, IO.K)("pipe"),
+       aO = (0, IO.K)("tank"),
+       QO = (0, IO.K)("port"),
+       LO = "Reactor Port";
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1263-L1267` → after: `L557-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L557-L561) · [Before (L1263-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1263-L1267)

```diff
-       return JI.map((JI => {
-         if ("string" === typeof JI) return JI;
-         const pI = "str" in JI ? JI.str : JI;
-         return "string" === typeof pI ? pI : "entityName" in pI ? pI.entityName : "translationKey" in pI ? II(pI.translationKey, (0, rI.o)(pI.params, iI)) : ""
-       })).join("")
+       const TO = new Set([HO.g, HO.d, LO, ...DO, ...MO, ...OO ? [IO.l] : []]);
+       return {
+         makers: new Set(DO),
+         roots: TO
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1270-L1273` → after: `L585-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L585-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L585-L595) · [Before (L1270-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1270-L1273)

```diff
-     function EI(II, JI, iI, mI, EI) {
-       return EI - mI < 6e4 ? II(`${iI}JustNow`) : II(iI, {
-         time: (0, pI.hb)((0, rI.m)(JI, iI), mI, EI)
-       })
+     function pO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const MO = TO.j[OO],
+         SO = null === MO || void 0 === MO ? void 0 : MO.meta.rootName,
+         gO = zO[DO];
+       if (!SO || !gO.roots.has(SO)) return null;
+       if ((0, HO.l)(SO)) return (0, IO.J)(MO.name) === DO ? kO : null;
+       if (SO === IO.l) return aO;
+       if (SO === LO) return MO.name.endsWith("|Water") ? QO : null;
+       const [EO, PO] = uO.c[(MO.meta.rot || 1) - 1];
+       return (0, IO.K)(gO.makers.has(SO) ? "maker" : "user", [-EO, 0, -PO])
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1289-L1306` → after: `L598-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L598-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L598-L608) · [Before (L1289-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1289-L1306)

```diff
-     function rI(II, JI) {
-       return pI.map((iI => {
-         let {
-           group: pI,
-           title: rI
-         } = iI;
-         const mI = II.filter((II => II.group === pI && void 0 === II.parent)).map((iI => {
-           const pI = !0 === JI(iI) ? II.filter((II => II.parent === iI.key)) : [];
-           return {
-             rule: iI,
-             children: pI
-           }
-         }));
-         return {
-           group: pI,
-           title: rI,
- ... (2 more removed lines; see GitHub link above)
+     function wO(OO, DO, MO, SO) {
+       let HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+         makers: uO
+       } = zO[HO];
+       return xO.some(((aO, QO) => {
+         var LO, gO;
+         let [zO, EO, PO] = aO;
+         const xO = OO(DO + zO, MO + EO, SO + PO),
+           wO = pO(xO, HO);
+         return null !== wO && uO.has(null !== (LO = null === (gO = TO.j[xO]) || void 0 === gO ? void 0 : gO.meta.rootName) && void 0 !== LO ? LO : "") && !(0, IO.O)(kO, wO, XO[QO])
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1311-L1321` → after: `L613-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L613-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L613-L645) · [Before (L1311-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1311-L1321)

```diff
-       return II.flatMap((II => {
-         let {
-           items: JI
-         } = II;
-         return JI.flatMap((II => {
-           let {
-             rule: JI,
-             children: iI
-           } = II;
-           return [JI, ...iI]
-         }))
+       const DO = TO.j[OO];
+       return DO ? (0, IO.J)(DO.name) : null
+     }
+     let ZO = null;
+ 
+     function KO(OO) {
+       if (!ZO) {
+         ZO = new Map;
+         for (const OO of ["water", "cryo"])
+           for (let DO = 0; DO < 64; DO++)
+             for (const MO of [!1, !0]) ZO.set((0, HO.m)(OO, DO, MO), {
+               bL: OO,
+               mask: DO,
+               full: MO
+             })
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1325` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L690) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1325)

```diff
-   45180: (II, JI, iI) => {
+   45376: (OO, DO, MO) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1327` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L692-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L692-L693) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1327)

```diff
-       b: () => mI
+       c: () => TO,
+       e: () => HO
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1329-L1330` → after: `L695-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L695-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L695-L714) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1329-L1330)

```diff
-     var pI = iI(66),
-       rI = iI(6468);
+     const TO = ["Chest", "Loot Chest", "Moonstone Chest"],
+       SO = [{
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

#### 41. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1332-L1342` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L716-L717) · [Before (L1332-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L1332-L1342)

```diff
-     function mI(II, JI) {
-       const [iI, mI] = (0, pI.useState)(II), EI = iI >= JI;
-       return EI && iI !== 1 / 0 && mI(1 / 0), (0, pI.useLayoutEffect)((() => {
-         if (EI) return;
-         let II = !0;
-         return (0, rI.i)().then((() => {
-           II && mI((II => II + 1))
-         })), () => {
-           II = !1
-         }
-       }), [iI, EI]), EI ? 1 / 0 : iI
+     function HO(OO) {
+       return SO.find((DO => DO.exactMatch ? OO === DO.name : OO.includes(DO.name)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L4)

```diff
-   46072: (II, JI, iI) => {
+   45415: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6-L12` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L6-L12) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L6-L12)

```diff
-       c: () => xI,
-       g: () => pI,
-       k: () => MI,
-       m: () => rI,
-       p: () => EI,
-       s: () => gI,
-       w: () => wI
+       e: () => XO,
+       h: () => zO,
+       j: () => LO,
+       l: () => uO,
+       o: () => wO,
+       r: () => kO,
+       v: () => gO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L14-L60` → after: `L14-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L14-L47) · [Before (L14-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L14-L60)

```diff
-     const pI = 1.001,
-       rI = .501,
-       mI = .025,
-       EI = .75,
-       gI = .375,
-       wI = 1 - (1 - EI) / (1 - gI);
-     const MI = .08,
-       uI = 4;
- 
-     function xI() {
-       const II = rI,
-         JI = mI,
-         iI = II - JI / 2,
-         pI = (2 * II - 2 * JI) / (2 * uI - 1),
-         EI = [];
-       for (const rI of [-iI, iI])
- ... (31 more removed lines; see GitHub link above)
+     var TO = MO(9680),
+       SO = MO(9579);
+     const HO = TO.n.map((OO => {
+         const DO = (0, TO.l)(OO.source, OO.reach).map((OO => SO.j[OO].id)),
+           MO = "water" === OO.family;
+         return Object.freeze({
+           name: OO.kind,
+           family: OO.family,
+           reach: OO.reach,
+           stepTicks: MO ? 5 : 10,
+           slopeDistance: MO ? 4 : 2,
+           sourceId: SO.j[OO.source].id,
+           fallingId: SO.j[(0, TO.i)(OO.source)].id,
+           flowingIds: Object.freeze(DO),
+           makesSources: "placedWater" === OO.kind,
+           stillId: SO.j[OO.still].id
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L63-L105` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L50) · [Before (L63-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L63-L105)

```diff
-       return Math.floor(II).toLocaleString("en-US")
-     }
-     const mI = 2e3,
-       EI = .005,
-       gI = .001,
-       wI = 2,
-       MI = "Fluid Tank",
-       uI = "Coolant Mixer",
-       xI = 144;
- 
-     function kI(II) {
-       const JI = II.split("|")[0];
-       return (0, pI.m)(JI) ? JI === pI.c ? "cryo" : "water" : null
-     }
-     const eI = [
-         [1, 0, 0],
- ... (27 more removed lines; see GitHub link above)
+       return HO.find((DO => DO.name === OO))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L109` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L54) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L109)

```diff
-       return "pipe" === II || "tank" === II || "maker" === II
+       return null === OO ? void 0 : IO.get(OO)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L112-L171` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L61-L63) · [Before (L112-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L112-L171)

```diff
-     function XI(II, JI, iI) {
-       return 0 !== (II.faces & 1 << iI) && 0 !== (JI.faces & 1 << (1 ^ iI)) && (LI(II.kind) || LI(JI.kind))
-     }
-     const HI = (II, JI, iI, pI) => ({
-         input: II,
-         inputAmount: pI,
-         output: JI,
-         outputAmount: iI
-       }),
-       qI = {
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
- ... (44 more removed lines; see GitHub link above)
+     function LO(OO) {
+       var DO, MO;
+       return null !== (DO = null === (MO = kO(OO)) || void 0 === MO ? void 0 : MO.kind.family) && void 0 !== DO ? DO : gO(OO)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L175-L177` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L67-L68) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L175-L177)

```diff
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const iI = hI(qI["Coolant Mixer"], xI) * JI;
-       return II <= 0 ? 0 : Math.ceil(II / iI - 1e-9)
+       var DO;
+       return null === OO ? null : null !== (DO = QO.get(OO)) && void 0 !== DO ? DO : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L179-L205` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L70) · [Before (L179-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L179-L205)

```diff
-     const KI = "baf2Water",
-       yI = "baf2WaterRequest"
-   },
-   46103: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => sI,
-       h: () => tI
-     });
-     var pI = iI(12989),
-       rI = iI(13020);
-     const mI = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1],
-       [0, 1, 0],
- ... (11 more removed lines; see GitHub link above)
+     SO.j.Obsidian.id, SO.j["Messy Stone"].id;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L208-L209` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L73) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L208-L209)

```diff
-       let [JI, iI] = II;
-       return [-iI, JI]
+       return HO.filter((DO => DO.family === OO)).flatMap((OO => [OO.stillId, OO.sourceId, OO.fallingId, ...OO.flowingIds]))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L213` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L78) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L213)

```diff
-       return II[0] === JI[0] && II[1] === JI[1]
+       return DO && "water" === OO ? EO : 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L216-L266` → after: `L84-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L84-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L84-L94) · [Before (L216-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L216-L266)

```diff
-     function kI(II, JI) {
-       return II[0] * JI[0] + II[1] * JI[1] === 0
-     }
-     const eI = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
-     var PI = iI(13065);
- 
-     function DI(II, JI, iI, pI, rI) {
-       return JI < PI.m || JI >= PI.m + PI.p || Math.floor(II / PI.s) === Math.floor(pI / PI.s) && Math.floor(iI / PI.s) === Math.floor(rI / PI.s)
-     }
-     const LI = "Splitter",
-       XI = "Sorting Gate",
- ... (35 more removed lines; see GitHub link above)
+     function wO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CO() + 1,
+         DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TO.e,
+         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.b;
+       const SO = new Uint8Array(OO);
+       for (const TO of HO) {
+         const HO = ("water" === TO.family ? 1 : 2) << 4,
+           kO = DO && "water" === TO.family ? pO : 0,
+           aO = HO | kO | PO(TO.family, DO);
+         for (const DO of [TO.stillId, TO.sourceId]) DO < OO && (SO[DO] = aO);
+         for (const DO of [TO.fallingId, ...TO.flowingIds]) DO < OO && (SO[DO] = MO ? HO | kO | xO | ("flowing" !== (uO = IO.get(DO)).state ? 0 : 2 + Math.round(12 * uO.distance / uO.kind.reach)) : aO)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L268-L528` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L96) · [Before (L268-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L268-L528)

```diff
-     }
- 
-     function NI(II, JI, iI, pI) {
-       return FI(II(JI, iI, pI))
-     }
- 
-     function AI(II, JI) {
-       return null !== JI ? (0, nI.b)(nI.k, II, JI) : 1 === II ? nI.k : `${nI.k}|meta|rot${II}`
-     }
- 
-     function VI(II, JI, iI, pI, rI) {
-       let {
-         rot: mI,
-         half: EI
-       } = rI;
-       const [gI, wI] = (0, nI.h)(mI, EI), MI = NI(II, JI + gI, iI, pI + wI);
- ... (245 more removed lines; see GitHub link above)
+       var uO;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L532-L717` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/363.js#L100-L103) · [Before (L532-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/363.js#L532-L717)

```diff
-     function tI(II) {
-       for (const pI of fI) {
-         var JI, iI;
-         if (pI.handles(II)) return null !== (JI = null === (iI = pI.placedBy) || void 0 === iI ? void 0 : iI.call(pI, II)) && void 0 !== JI ? JI : null
-       }
-       return null
-     }
-   },
-   46110: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => nI,
-       e: () => hI,
-       i: () => qI
-     });
-     var pI = iI(12989),
-       rI = iI(13011),
- ... (170 more removed lines; see GitHub link above)
+     function CO() {
+       let OO = 0;
+       for (const DO of HO) OO = Math.max(OO, DO.stillId, DO.sourceId, DO.fallingId, ...DO.flowingIds);
+       return OO
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 1. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/364.js#L4)

```diff
-   45935: (II, JI, iI) => {
+   45678: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L7-L12` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/364.js#L7) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/364.js#L7-L12)

```diff
-       e: () => eI,
-       g: () => xI,
-       k: () => gI,
-       m: () => qI,
-       p: () => wI,
-       q: () => kI
+       g: () => wO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L14-L47` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/364.js#L9-L19) · [Before (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/364.js#L14-L47)

```diff
-     var pI = iI(13081),
-       rI = iI(12989);
-     const mI = pI.r.map((II => {
-         const JI = (0, pI.m)(II.source, II.reach).map((II => rI.e[II].id)),
-           iI = "water" === II.family;
-         return Object.freeze({
-           name: II.kind,
-           family: II.family,
-           reach: II.reach,
-           stepTicks: iI ? 5 : 10,
-           slopeDistance: iI ? 4 : 2,
-           sourceId: rI.e[II.source].id,
-           fallingId: rI.e[(0, pI.k)(II.source)].id,
-           flowingIds: Object.freeze(JI),
-           makesSources: "placedWater" === II.kind,
-           stillId: rI.e[II.still].id
- ... (18 more removed lines; see GitHub link above)
+     var TO = MO(43223),
+       SO = MO(43227),
+       HO = MO(43027),
+       IO = MO(43183),
+       uO = MO(43220),
+       kO = MO(43214),
+       aO = MO(43074),
+       QO = MO(43085),
+       LO = MO(43331),
+       gO = MO(43434),
+       zO = MO(43280);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L49-L50` → after: `L21-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/364.js#L21-L45) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/364.js#L49-L50)

```diff
-     function gI(II) {
-       return mI.find((JI => JI.name === II))
+     function EO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const TO = DO.width,
+         SO = DO.height;
+       if (OO instanceof Float32Array) {
+         let DO = OO.byteLength / OO.BYTES_PER_ELEMENT;
+         const MO = new Uint8Array(DO);
+         for (; --DO >= 0;) {
+           let TO = OO[DO];
+           TO < 0 ? TO = 0 : TO > 1 && (TO = 1), MO[DO] = 255 * TO
+         }
+         OO = MO
+       }
+       const HO = document.createElement("canvas");
+       HO.width = TO, HO.height = SO;
+       const IO = HO.getContext("2d");
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L54` → after: `L49-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/364.js#L49-L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/364.js#L54)

```diff
-       return null === II ? void 0 : EI.get(II)
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const TO = OO.getInternalTexture();
+       if (!TO) return null;
+       const SO = OO._readPixelsSync(DO, MO);
+       return SO ? EO(SO, OO.getSize(), TO.invertY) : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L56-L63` → after: `L56-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/364.js#L56-L62) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/364.js#L56-L63)

```diff
-     const MI = new Uint8Array(65536);
-     for (const [ZI, KI] of EI) MI[ZI] = "source" === KI.state ? 1 : 2;
-     const uI = new Map;
-     for (const ZI of mI) uI.set(ZI.stillId, ZI.family);
- 
-     function xI(II) {
-       var JI, iI;
-       return null !== (JI = null === (iI = wI(II)) || void 0 === iI ? void 0 : iI.kind.family) && void 0 !== JI ? JI : kI(II)
+     async function xO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const TO = OO.getInternalTexture();
+       if (!TO) return null;
+       const SO = await OO.readPixels(DO, MO);
+       return SO ? EO(SO, OO.getSize(), TO.invertY) : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L65-L82` → after: `L64-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L64-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/364.js#L64-L536) · [Before (L65-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/364.js#L65-L82)

```diff
- 
-     function kI(II) {
-       var JI;
-       return null === II ? null : null !== (JI = uI.get(II)) && void 0 !== JI ? JI : null
-     }
-     rI.e.Obsidian.id, rI.e["Messy Stone"].id;
- 
-     function eI(II) {
-       return mI.filter((JI => JI.family === II)).flatMap((II => [II.stillId, II.sourceId, II.fallingId, ...II.flowingIds]))
-     }
-     const PI = 2;
- 
-     function DI(II, JI) {
-       return JI && "water" === II ? PI : 0
-     }
-     const LI = 64,
- ... (2 more removed lines; see GitHub link above)
+     var XO = MO(43667),
+       pO = MO(43247);
+     let wO = (() => {
+         var OO;
+         let DO, MO, EO, wO, CO, ZO, KO, UO, sO, AO, RO, jO, eO, yO = uO.e,
+           iO = [],
+           YO = [],
+           WO = [],
+           fO = [],
+           NO = [],
+           lO = [],
+           dO = [],
+           qO = [],
+           hO = [],
+           rO = [],
+           cO = [],
+ ... (457 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L85-L103` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/364.js#L539) · [Before (L85-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/364.js#L85-L103)

```diff
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hI() + 1,
-         JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.g,
-         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.d;
-       const rI = new Uint8Array(II);
-       for (const pI of mI) {
-         const mI = ("water" === pI.family ? 1 : 2) << 4,
-           wI = JI && "water" === pI.family ? HI : 0,
-           MI = mI | wI | DI(pI.family, JI);
-         for (const JI of [pI.stillId, pI.sourceId]) JI < II && (rI[JI] = MI);
-         for (const JI of [pI.fallingId, ...pI.flowingIds]) JI < II && (rI[JI] = iI ? mI | wI | LI | ("flowing" !== (gI = EI.get(JI)).state ? 0 : 2 + Math.round(12 * gI.distance / gI.kind.reach)) : MI)
-       }
-       var gI;
-       return rI
-     }
- 
-     function hI() {
- ... (3 more removed lines; see GitHub link above)
+       CO || (CO = !0, (0, kO.d)("BABYLON.Texture", wO), pO.d._TextureParser = wO.Parse)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/365.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/365.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L7` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L11) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L7)

```diff
-   46174: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => ZI,
-       h: () => qI
+   46388: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       RESET_AFTER_PICK_MS: () => ZO,
+       chromiumMajorOf: () => XO,
+       pageGpuClass: () => pO,
+       resetStaleWebGpuOff: () => CO,
+       scheduleWebGpuOffReset: () => UO,
+       webGpuOffResetSkip: () => xO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L9-L19` → after: `L13-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L13-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/365.js#L13-L54) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/365.js#L9-L19)

```diff
-     var pI = iI(43640),
-       rI = iI(43642),
-       mI = iI(43440),
-       EI = iI(43596),
-       gI = iI(43635),
-       wI = iI(43627),
-       MI = iI(43498),
-       uI = iI(43515),
-       xI = iI(43744),
-       kI = iI(43845),
-       eI = iI(43693);
+     var TO = MO(383),
+       SO = MO(2218),
+       HO = MO(897),
+       IO = MO(96),
+       uO = MO(761),
+       kO = MO(732),
+       aO = MO(741),
+       QO = MO(27),
+       LO = MO(720),
+       gO = MO(1e3),
+       zO = MO(994),
+       EO = MO(41373);
+     const PO = 134;
+ 
+     function xO(OO) {
+       if (OO.override()) return "override";
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L22-L32` → after: `L57-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L57-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/365.js#L57-L65) · [Before (L22-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/365.js#L22-L32)

```diff
-       let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const pI = JI.width,
-         rI = JI.height;
-       if (II instanceof Float32Array) {
-         let JI = II.byteLength / II.BYTES_PER_ELEMENT;
-         const iI = new Uint8Array(JI);
-         for (; --JI >= 0;) {
-           let pI = II[JI];
-           pI < 0 ? pI = 0 : pI > 1 && (pI = 1), iI[JI] = 255 * pI
-         }
-         II = iI
+       const MO = null === DO || void 0 === DO ? void 0 : DO.find((OO => {
+         let {
+           brand: DO
+         } = OO;
+         return "Chromium" === DO
+       }));
+       if (void 0 !== MO) {
+         const OO = Number.parseInt(MO.version, 10);
+         return Number.isFinite(OO) ? OO : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L34-L45` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/365.js#L67-L69) · [Before (L34-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/365.js#L34-L45)

```diff
-       const mI = document.createElement("canvas");
-       mI.width = pI, mI.height = rI;
-       const EI = mI.getContext("2d");
-       if (!EI) return null;
-       const gI = EI.createImageData(pI, rI);
-       if (gI.data.set(II), EI.putImageData(gI, 0, 0), iI) {
-         const II = document.createElement("canvas");
-         II.width = pI, II.height = rI;
-         const JI = II.getContext("2d");
-         return JI ? (JI.translate(0, rI), JI.scale(1, -1), JI.drawImage(mI, 0, 0), II.toDataURL("image/png")) : null
-       }
-       return mI.toDataURL("image/png")
+       if (/\b(Firefox|FxiOS|Edge)\//.test(OO)) return null;
+       const TO = /\bChrome\/(\d+)/.exec(OO);
+       return null === TO ? null : Number.parseInt(TO[1], 10)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L48-L54` → after: `L72-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/365.js#L72-L75) · [Before (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/365.js#L48-L54)

```diff
-     function DI(II) {
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const pI = II.getInternalTexture();
-       if (!pI) return null;
-       const rI = II._readPixelsSync(JI, iI);
-       return rI ? PI(rI, II.getSize(), pI.invertY) : null
+     function pO() {
+       var OO;
+       const DO = (0, kO.n)();
+       return "windows" === (0, IO.getOperatingSystem)() ? null === DO ? null : (0, HO.u)(DO) : (0, HO.q)(null !== (OO = null === DO || void 0 === DO ? void 0 : DO.vendor) && void 0 !== OO ? OO : "")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L56-L62` → after: `L77-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L77-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/365.js#L77-L122) · [Before (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/365.js#L56-L62)

```diff
-     async function LI(II) {
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const pI = II.getInternalTexture();
-       if (!pI) return null;
-       const rI = await II.readPixels(JI, iI);
-       return rI ? PI(rI, II.getSize(), pI.invertY) : null
+     const wO = 2592e6;
+ 
+     function CO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           override: () => null !== (0, EO.U)(),
+           heldBack: () => gO.g,
+           os: IO.getOperatingSystem,
+           chromiumMajor: () => {
+             var OO;
+             const DO = null === (OO = navigator.userAgentData) || void 0 === OO ? void 0 : OO.brands;
+             return XO(navigator.userAgent, DO)
+           },
+           stored: OO => QO.g.getItem(OO),
+           oldIntelSeen: aO.n,
+           gpuClass: pO,
+           androidApp: () => "mobileAndroid" === uO.siteUsed,
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L64-L525` → after: `L124-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/365.js#L124-L132) · [Before (L64-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/365.js#L64-L525)

```diff
-     var XI = iI(44053),
-       HI = iI(43662);
-     let qI = (() => {
-         var II;
-         let JI, iI, PI, qI, hI, ZI, KI, yI, cI, nI, CI, FI, NI, AI = gI.c,
-           VI = [],
-           bI = [],
-           WI = [],
-           GI = [],
-           jI = [],
-           oI = [],
-           fI = [],
-           sI = [],
-           tI = [],
-           SI = [],
-           TI = [],
- ... (446 more removed lines; see GitHub link above)
+     const ZO = 2e4;
+     let KO = !1;
+ 
+     function UO() {
+       KO || (KO = !0, setTimeout((() => {
+         try {
+           const OO = CO();
+           null !== OO && (0, SO.e)({
+             id: "device.webgpu_off_reset",
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L528-L539` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/365.js#L135-L138) · [Before (L528-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/365.js#L528-L539)

```diff
-         })(), II.SerializeBuffers = !0, II.ForceSerializeBuffers = !1, II.OnTextureLoadErrorObservable = new mI.c, II._SerializeInternalTextureUniqueId = !1, II._CubeTextureParser = (II, JI, iI) => {
-           throw (0, MI.j)("CubeTexture")
-         }, II._CreateMirror = (II, JI, iI, pI) => {
-           throw (0, MI.j)("MirrorTexture")
-         }, II._CreateRenderTargetTexture = (II, JI, iI, pI, rI) => {
-           throw (0, MI.j)("RenderTargetTexture")
-         }, II.NEAREST_SAMPLINGMODE = 1, II.NEAREST_NEAREST_MIPLINEAR = 8, II.BILINEAR_SAMPLINGMODE = 2, II.LINEAR_LINEAR_MIPNEAREST = 11, II.TRILINEAR_SAMPLINGMODE = 3, II.LINEAR_LINEAR_MIPLINEAR = 3, II.NEAREST_NEAREST_MIPNEAREST = 4, II.NEAREST_LINEAR_MIPNEAREST = 5, II.NEAREST … [truncated]
-       })(),
-       hI = !1;
- 
-     function ZI() {
-       hI || (hI = !0, (0, wI.g)("BABYLON.Texture", qI), HI.c._TextureParser = qI.Parse)
+         } catch (OO) {
+           console.error("The WebGPU setting's off reset failed", OO)
+         }
+       }), ZO))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/366.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/366.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   46264: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => YI
+   55472: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => TT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L9` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L8-L19) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L8-L9)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
+     var TO = MO(55478),
+       SO = MO(55528),
+       HO = MO(55532),
+       IO = MO(63),
+       uO = MO(80),
+       kO = MO(55542),
+       aO = MO(55551),
+       QO = MO(7698),
+       LO = MO(55554),
+       gO = MO(2558),
+       zO = MO(55562),
+       EO = MO(55583),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L11-L46` → after: `L21-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L21-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L21-L165) · [Before (L11-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L11-L46)

```diff
-       EI = iI(42073),
-       gI = iI(1566),
-       wI = iI(1908),
-       MI = iI(7136),
-       uI = iI(45023),
-       xI = iI(468),
-       kI = iI(38350),
-       eI = iI(42071),
-       PI = iI(1453);
-     const DI = (0, pI.memo)((function(II) {
-       let {
-         badge: JI,
-         rarities: iI,
-         picked: pI,
-         onPick: rI,
-         dragProps: EI,
- ... (20 more removed lines; see GitHub link above)
+       xO = MO(55536),
+       XO = MO(55538),
+       pO = MO(1951),
+       wO = MO(42248),
+       CO = MO(706),
+       ZO = MO(4232),
+       KO = MO(41313),
+       UO = MO(1926),
+       sO = MO(675),
+       AO = MO(1538),
+       RO = MO(55628),
+       jO = MO(55481),
+       eO = MO(55489),
+       yO = MO(2601),
+       iO = MO(3411),
+       YO = MO(18),
+ ... (129 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L48-L58` → after: `L167-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L167-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L167-L203) · [Before (L48-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L48-L58)

```diff
-         children: [(0, PI.jsxs)("span", {
-           className: "AchievementCabinetBadgeTile",
-           children: [(0, PI.jsx)(kI.b, {
-             scope: LI.scope,
-             id: LI.id,
-             locked: null === LI.unlockedAt,
-             hidden: LI.hidden,
-             lockBadge: !1
-           }), qI && (0, PI.jsx)("span", {
-             className: mI()("AchievementCabinetBadgeClaim", {
-               Here: qI.here
+         provide: OO => eO.j.eS.from(OO)
+       }),
+       GO = jO.A.define({
+         create: () => !1,
+         update: (OO, DO) => OO || void 0 !== DO.annotation(jO.C.userEvent) && !DO.annotation(jO.C.remote)
+       }),
+       nO = [bO, GO];
+ 
+     function OD(OO) {
+       return OO.field(GO)
+     }
+     const DD = jO.y.define(),
+       MD = ["CodeLineFlash", "CodeLineFlashAgain"].map((OO => eO.b.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${OO} 1500ms ease-out`
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L60-L77` → after: `L205-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L205-L211) · [Before (L60-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L60-L77)

```diff
-           }), wI && (0, PI.jsx)("span", {
-             className: "AchievementCabinetBadgeEndsIn",
-             children: (0, eI.F)(xI, DI.code, wI)
-           }), XI && (0, PI.jsx)("span", {
-             className: "AchievementCabinetBadgeTiers",
-             children: JI.tiers.map((II => (0, PI.jsx)("span", {
-               className: mI()("AchievementCabinetBadgeTier", {
-                 Earned: null !== II.unlockedAt,
-                 ToClaim: II.toClaim
-               })
-             }, II.key)))
-           })]
-         }), null !== MI && (0, PI.jsx)("span", {
-           className: "AchievementCabinetBadgeCaption",
-           children: MI
-         })]
- ... (2 more removed lines; see GitHub link above)
+           }), 1500))
+         }
+         destroy() {
+           window.clearTimeout(this.timer)
+         }
+       })],
+       SD = 3e4;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L80-L98` → after: `L214-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L214-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L214-L288) · [Before (L80-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L80-L98)

```diff
-       let {
-         endsIn: iI = null,
-         ...pI
-       } = II, {
-         endsIn: rI = null,
-         ...mI
-       } = JI;
-       return (0, xI.yd)(pI, mI) && (0, xI.yd)(iI, rI)
-     }
-     var XI = iI(2008),
-       HI = iI(1868),
-       qI = iI(45036),
-       hI = iI(45045),
-       ZI = iI(45049),
-       KI = iI(45060),
-       yI = iI(45063),
- ... (3 more removed lines; see GitHub link above)
+       const MO = (0, IO.useRef)(null);
+       (0, IO.useEffect)((() => {
+         var OO;
+         (null === (OO = MO.current) || void 0 === OO ? void 0 : OO.path) !== DO && (MO.current = null)
+       }), [DO]);
+       const TO = OO => {
+         var TO;
+         const SO = MO.current;
+         if (null === OO || void 0 === OO || !OO.dom.isConnected || !SO || SO.path !== DO) return;
+         MO.current = null;
+         const {
+           LL: IO
+         } = SO;
+         if (IO && null !== IO.text && performance.now() - IO.at < SD) {
+           const DO = function(OO, DO) {
+             if (OO === DO) return null;
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L100-L109` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L290) · [Before (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L100-L109)

```diff
-     function FI(II) {
-       let {
-         badge: JI,
-         snapshot: iI,
-         context: rI,
-         shownKey: EI,
-         onShowTier: xI,
-         onClose: DI,
-         nowMs: LI
-       } = II;
+     function kD(OO, DO) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L111-L133` → after: `L292-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L292-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L292-L326) · [Before (L111-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L111-L133)

```diff
-         t: HI,
-         selectedLanguage: yI
-       } = (0, gI.D)(), cI = (0, uI.z)(JI, EI), FI = (0, uI.s)(JI, cI), WI = null === cI.unlockedAt, GI = (0, eI.l)(HI, cI), jI = WI ? cI : JI.next, oI = null === jI || null === jI.countsIn || jI.hidden ? null : (0, eI.j)(HI, jI.countsIn, jI.scope, jI.countsInMaxPerMinute), fI = r … [truncated]
-         after: dI
-       } = (0, MI.e)(SI, "y", cI.key), aI = (0, pI.useRef)(!0);
-       return (0, pI.useEffect)((() => {
-         var II;
-         null === EI || aI.current || (null === (II = TI.current) || void 0 === II || II.focus());
-         aI.current = !1
-       }), [EI]), (0, PI.jsxs)(CI.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         ref: SI,
-         className: mI()("AchievementCabinetDetail", (0, hI.h)(cI.difficulty), {
-           MoreBelow: dI
- ... (7 more removed lines; see GitHub link above)
+         t: MO
+       } = (0, uD.E)();
+       (0, UO.f)("CodeEditorInsertText", (TO => {
+         let {
+           text: SO,
+           focus: HO
+         } = TO;
+         const IO = OO.current,
+           uO = null !== IO && void 0 !== IO && IO.dom.isConnected ? function(OO, DO) {
+             if (!OD(OO)) return null;
+             const {
+               from: MO,
+               to: TO
+             } = OO.selection.main, SO = MO + DO.length;
+             return {
+               changes: {
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L135-L214` → after: `L328-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L328-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L328-L343) · [Before (L135-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L135-L214)

```diff
-         }), (0, PI.jsxs)("div", {
-           ref: TI,
-           className: "AchievementCabinetDetailHead",
-           tabIndex: -1,
-           children: [(0, PI.jsx)(kI.b, {
-             className: "AchievementCabinetDetailIcon",
-             scope: cI.scope,
-             id: cI.id,
-             locked: WI,
-             hidden: cI.hidden
-           }), (0, PI.jsxs)("div", {
-             className: "AchievementCabinetDetailHeading",
-             children: [(0, PI.jsx)("span", {
-               className: "AchievementCabinetDetailTitle",
-               children: (0, eI.G)(HI, cI)
-             }), (0, PI.jsxs)("span", {
- ... (64 more removed lines; see GitHub link above)
+         }), 1500)) : (0, ID.l)(SO).then((() => {
+           DO({
+             message: MO("codeEditorWorld:pickCopied", {
+               coords: SO
+             }),
+             type: "success"
+           })
+         }), (OO => {
+           console.error("Pick could not copy the coordinates", OO), DO({
+             message: MO("codeEditorWorld:pickPlaceCursor", {
+               coords: SO
+             }),
+             type: "warning"
+           })
+         }))
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L218-L236` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L362) · [Before (L218-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L218-L236)

```diff
-       let {
-         view: JI
-       } = II;
-       const {
-         t: iI,
-         selectedLanguage: pI
-       } = (0, gI.D)();
-       return null !== JI.unlockedAt ? (0, PI.jsx)("span", {
-         className: "AchievementCabinetDetailDate",
-         children: JI.undated ? iI("achievements:earned") : iI("achievements:unlockedOn", {
-           date: (0, eI.b)(pI.code, JI.unlockedAt)
-         })
-       }) : JI.hidden ? (0, PI.jsx)("span", {
-         className: "AchievementCabinetDetailSecret",
-         children: iI("achievements:secretProgress")
-       }) : JI.progress && (0, PI.jsx)(cI.e, {
- ... (3 more removed lines; see GitHub link above)
+       return OO >= 10 ? 5 * Math.round(OO / 5) : Math.max(1, Math.round(OO))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L241-L243` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L392) · [Before (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L241-L243)

```diff
-         view: JI,
-         next: iI,
-         onPick: pI
+         agoMs: MO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L246-L287` → after: `L396-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L396-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L396-L400) · [Before (L246-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L246-L287)

```diff
-         t: rI,
-         selectedLanguage: EI
-       } = (0, gI.D)(), wI = null === JI.unlockedAt, MI = wI ? (0, eI.M)(rI, EI.code, JI.xp) : JI.undated ? rI("achievements:earned") : (0, eI.b)(EI.code, JI.unlockedAt);
-       return (0, PI.jsxs)("button", {
-         type: "button",
-         className: mI()("AchievementCabinetTier", (0, hI.h)(JI.difficulty), {
-           Locked: wI,
-           Next: iI
-         }),
-         onClick: pI,
-         children: [(0, PI.jsx)(kI.b, {
-           scope: JI.scope,
-           id: JI.id,
-           locked: wI,
-           hidden: JI.hidden,
-           lockBadge: !1
- ... (26 more removed lines; see GitHub link above)
+         unit: TO,
+         count: SO
+       } = PD(MO);
+       return DO("s" === TO ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(SO)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L291` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L404) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L291)

```diff
-     function VI(II) {
+     function ZD(OO, DO) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L293` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L406) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L293)

```diff
-         text: JI
+         errors: MO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L295-L310` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L408-L409) · [Before (L295-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L295-L310)

```diff
-       return (0, PI.jsx)(HI.g, {
-         delayShow: 0,
-         tapToggles: !0,
-         edgeGap: 8,
-         tooltipInner: (0, PI.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: JI
-         }),
-         children: (0, PI.jsx)("button", {
-           type: "button",
-           className: "AchievementCabinetDetailCountsIn",
-           "aria-label": JI,
-           children: (0, PI.jsx)(wI.d, {
-             name: "circle-question"
-           })
-         })
+       return 1 === MO ? DO("codeEditorConsole:activityErrorsOne") : DO("codeEditorConsole:activityErrors", {
+         count: String(MO)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L314` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L413) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L314)

```diff
-     function bI(II) {
+     function KD(OO, DO) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L316-L318` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L415) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L316-L318)

```diff
-         badge: JI,
-         snapshot: iI,
-         save: rI
+         ms: MO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L320-L346` → after: `L417-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L417-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L417-L446) · [Before (L320-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L320-L346)

```diff
-       const {
-         t: mI
-       } = (0, gI.D)(), [MI, xI] = (0, pI.useState)(!1), kI = (0, yI.g)(), [eI, DI] = (0, pI.useState)(null), LI = II => (0, uI.b)(JI, II), qI = iI.showcase.some(LI), hI = !qI && iI.showcase.length >= EI.e;
-       return (0, PI.jsxs)(PI.Fragment, {
-         children: [(0, PI.jsx)(HI.g, {
-           tooltipInner: mI("achievements:showcaseFull"),
-           hideTooltip: !hI,
-           children: (0, PI.jsxs)(XI.V, {
-             className: "AchievementCabinetDetailAction",
-             active: qI,
-             disabled: hI || MI || kI,
-             onClick: () => {
-               const II = JI.face.key;
-               xI(!0), DI(null), rI(qI ? iI.showcase.filter((II => !LI(II))) : [...iI.showcase, II]).catch((JI => {
-                 console.warn("Couldn't save the achievement showcase", JI), DI(II)
-               })).finally((() => {
- ... (11 more removed lines; see GitHub link above)
+       const TO = ED(MO);
+       return TO < 1e3 ? DO("codeEditorWhatRan:msTotal", {
+         ms: String(TO)
+       }) : DO("codeEditorWhatRan:secondsTotal", {
+         seconds: (TO / 1e3).toFixed(1)
+       })
+     }
+ 
+     function UD(OO, DO) {
+       let MO;
+       return "waiting" === OO.state ? DO("codeEditorWhatRan:notYet") : (MO = "running" === OO.state ? DO("codeEditorWhatRan:running", {
+         count: String(zD(OO.perSecond))
+       }) : 1 === OO.runs ? DO("codeEditorWhatRan:ranOnce", {
+         ago: CD(OO, DO)
+       }) : DO("codeEditorWhatRan:ranTimes", {
+         count: String(OO.runs),
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L352-L356` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L480-L481) · [Before (L352-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L352-L356)

```diff
-         groups: JI,
-         rarities: iI,
-         picked: pI,
-         onPick: rI,
-         dragProps: mI
+         source: MO,
+         now: TO
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L359-L370` → after: `L484-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L484-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L484-L489) · [Before (L359-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L359-L370)

```diff
-         t: EI,
-         selectedLanguage: wI
-       } = (0, gI.D)();
-       return (0, PI.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, PI.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
-           children: (0, PI.jsx)("span", {
-             children: EI("achievements:limitedTime")
-           })
-         }), JI.map((II => {
-           var JI;
+         activity: SO,
+         runs: HO
+       } = MO.getState();
+       return null === SO || "notStarted" === (null === (DO = (0, aD.g)(HO)) || void 0 === DO ? void 0 : DO.verdict) ? null : function(OO, DO) {
+         const MO = Math.max(1, OO.windowMs / 1e3);
+         return OO.callbacks.filter((OO => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L372-L373` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L491) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L372-L373)

```diff
-             set: gI,
-             badges: MI
+             callback: DO
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L375-L398` → after: `L493-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L493-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L493-L517) · [Before (L375-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L375-L398)

```diff
-           return (0, PI.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [gI && (0, PI.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, eI.A)(EI, gI.scope)
-             }), (0, PI.jsx)(CI.d, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: MI.map((II => {
-                 const JI = (0, KI.l)(II.face.definition);
-                 return (0, PI.jsx)(DI, {
-                   badge: II,
-                   rarities: iI,
-                   picked: II === pI,
-                   onPick: rI,
- ... (8 more removed lines; see GitHub link above)
+           return DO !== LD.i
+         })).map((OO => {
+           let {
+             callback: TO,
+             runs: SO,
+             recentRuns: HO,
+             errors: IO,
+             ms: uO,
+             lastRanAt: kO
+           } = OO;
+           const aO = null === kO ? null : Math.max(0, DO - kO),
+             QO = HO / MO;
+           let LO = "waiting";
+           return null !== aO && (LO = QO > 1 ? "running" : "ran"), {
+             callback: TO,
+             state: LO,
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L400-L463` → after: `L519-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L519-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L519-L540) · [Before (L400-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L400-L463)

```diff
-     var GI = iI(45082),
-       jI = iI(45028),
-       oI = iI(45091);
-     const fI = (0, pI.memo)((function(II) {
-       let {
-         snapshot: JI,
-         sets: iI,
-         onPick: rI,
-         onCreatorGames: EI
-       } = II;
-       const {
-         t: wI
-       } = (0, gI.D)(), uI = (0, oI.c)(JI), xI = (0, pI.useRef)(null), kI = `${iI.map((II=>II.scope)).join()}/${uI.length>0}`, {
-         before: DI,
-         after: LI
-       } = (0, MI.e)(xI, "x", kI), XI = (II, JI) => {
- ... (48 more removed lines; see GitHub link above)
+ 
+     function YD(OO) {
+       return eO.q.fromClass(class {
+         constructor(DO) {
+           this.view = DO, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = yD(DO.state.field(eD)), this.unsubscribe = OO.source.subscribe((() => {
+             this.refresh()
+           })), this.clock = window.setInterval((() => {
+             this.refresh()
+           }), AD)
+         }
+         refresh() {
+           let DO = iD(OO);
+           const MO = this.view.state.field(eD);
+           null === DO && null !== MO ? (this.clearedAt ??= OO.now(), OO.now() - this.clearedAt < RD && (DO = MO)) : this.clearedAt = null;
+           const TO = yD(DO);
+           TO !== this.shown && (this.shown = TO, this.view.dispatch({
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L465` → after: `L542-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L542-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L542-L568) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L465)

```diff
-     }));
+     }
+     class WD extends eO.t {
+       constructor(OO, DO) {
+         super(), this.text = OO, this.className = DO
+       }
+       eq(OO) {
+         return OO.text === this.text && OO.className === this.className
+       }
+       toDOM() {
+         const OO = document.createElement("span");
+         return OO.className = this.className, OO.textContent = this.text, OO
+       }
+     }
+     class fD extends eO.t {
+       constructor(OO, DO) {
+         super(), this.title = OO, this.text = DO
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L469-L470` → after: `L572-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L572-L574) · [Before (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L469-L470)

```diff
-         direction: JI,
-         onClick: iI
+         state: DO,
+         fresh: MO,
+         errors: TO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L472-L486` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L576) · [Before (L472-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L472-L486)

```diff
-       const {
-         t: pI
-       } = (0, gI.D)();
-       return (0, PI.jsx)("button", {
-         type: "button",
-         className: mI()("AchievementSetPickerArrow", JI < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": pI(JI < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: II => {
-           iI(JI, II.currentTarget)
-         },
-         children: (0, PI.jsx)(wI.d, {
-           name: JI < 0 ? "caret-left" : "caret-right"
-         })
-       })
+       return `WhatRan-${DO}${MO?" WhatRanFresh":""}${TO>0?" WhatRanErrors":""}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L489` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L579) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L489)

```diff
-     function tI(II) {
+     function lD(OO, DO) {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L491-L495` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L581-L582) · [Before (L491-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L491-L495)

```diff
-         name: JI,
-         count: iI,
-         toClaim: pI = 0,
-         mastered: rI,
-         onClick: EI
+         translate: MO,
+         plainWords: TO
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L497-L522` → after: `L584-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L584-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L584-L637) · [Before (L497-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L497-L522)

```diff
-       const {
-         t: wI,
-         selectedLanguage: MI
-       } = (0, gI.D)(), uI = wI("achievements:toClaim", {
-         count: pI.toLocaleString(MI.code)
-       });
-       return (0, PI.jsxs)("div", {
-         ...(0, XI.fb)({
-           focusOnClick: !1
-         }),
-         className: mI()("AchievementSetPickerChip", {
-           Mastered: rI
-         }),
-         onClick: EI,
-         children: [(0, PI.jsx)("span", {
-           className: "AchievementSetPickerName",
- ... (10 more removed lines; see GitHub link above)
+       const SO = OO.field(eD);
+       if (null === SO) return eO.b.none;
+       const HO = new Map(SO.map((OO => [OO.callback, OO]))),
+         IO = (DO, MO) => OO.sliceDoc(DO, MO),
+         uO = TO(),
+         kO = [];
+       for (const {
+           callback: aO,
+           from: QO,
+           to: LO
+         }
+         of
+         function(OO, DO, MO) {
+           const TO = new Map;
+           for (let SO = OO.topNode.firstChild; null !== SO; SO = SO.nextSibling)
+             for (const OO of QD(SO, DO)) {
+ ... (38 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L525-L528` → after: `L640-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L640-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L640-L860) · [Before (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L525-L528)

```diff
-     var SI = iI(45099);
-     const TI = "(max-width: 600px)",
-       dI = .6,
-       aI = 120;
+     var qD = MO(55519);
+     const hD = "#e45649",
+       rD = "#383a42",
+       cD = "#696c77",
+       JD = "#986801",
+       BD = "#e5e5e6",
+       mD = "#fafafa",
+       FD = "#eaeaeb",
+       tD = "#526fff",
+       oD = eO.j.theme({
+         "&": {
+           color: rD,
+           backgroundColor: mD
+         },
+         ".cm-content": {
+           caretColor: tD
+ ... (205 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L531` → after: `L863-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L863-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L863-L878) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L531)

```diff
-       return JI.offsetHeight + (parseFloat(getComputedStyle(II).rowGap) || 0)
+       const MO = OO[DO];
+       let TO = "",
+         SO = !1,
+         HO = DO + 1;
+       for (; HO < OO.length && OO[HO] !== MO && ("`" === MO || "\n" !== OO[HO]);)
+         if ("\\" !== OO[HO]) "`" === MO && "$" === OO[HO] && "{" === OO[HO + 1] && (SO = !0), SO || (TO += OO[HO]), HO++;
+         else {
+           var IO;
+           const DO = null !== (IO = OO[HO + 1]) && void 0 !== IO ? IO : "";
+           var uO;
+           SO || (TO += null !== (uO = HM[DO]) && void 0 !== uO ? uO : DO), HO += 2
+         } return {
+         end: HO + 1,
+         text: TO,
+         dynamic: SO
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L535-L539` → after: `L882-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L882-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L882-L932) · [Before (L535-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L535-L539)

```diff
-       let {
-         snapshot: JI,
-         context: iI,
-         openOnKey: rI = null
-       } = II;
+       const DO = [],
+         MO = new Map,
+         TO = [];
+       let SO = 1,
+         HO = 0;
+       for (; HO < OO.length;) {
+         const uO = OO[HO];
+         if ("\n" === uO) SO++, HO++;
+         else if ("/" === uO && "/" === OO[HO + 1]) HO = OO.indexOf("\n", HO), HO = -1 === HO ? OO.length : HO;
+         else if ("/" === uO && "*" === OO[HO + 1]) {
+           const DO = OO.indexOf("*/", HO + 2),
+             MO = -1 === DO ? OO.length : DO + 2;
+           SO += OO.slice(HO, MO).split("\n").length - 1, HO = MO
+         } else if ("'" === uO || '"' === uO || "`" === uO) {
+           const {
+             end: DO
+ ... (35 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L541-L562` → after: `L934-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L934-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L934-L1095) · [Before (L541-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L541-L562)

```diff
-         t: xI,
-         selectedLanguage: LI
-       } = (0, gI.D)(), [XI, HI] = (0, pI.useState)(null), qI = (0, pI.useRef)(new Map), hI = (0, pI.useRef)(null), ZI = (0, pI.useRef)(null), cI = (0, pI.useRef)(null), nI = (0, pI.useRef)(null), NI = (0, pI.useRef)(null), AI = (0, KI.r)(JI.shown.sets), VI = (0, pI.useMemo)((() = … [truncated]
-         const [iI, rI] = (0, pI.useState)(null), mI = JI && !1 !== iI, {
-           cabinet: EI,
-           column: gI,
-           showcase: wI,
-           shelves: MI
-         } = II;
-         (0, pI.useLayoutEffect)((() => {
-           const II = EI.current,
-             JI = gI.current,
-             iI = wI.current;
-           if (null === II || null === JI || null === iI) return;
-           const pI = () => {
-             const pI = window.matchMedia(TI).matches ? II.clientHeight * dI : 0;
- ... (6 more removed lines; see GitHub link above)
+         index: HO
+       } = SO[0];
+       return {
+         line: OO.slice(0, HO).split("\n").length,
+         index: HO,
+         end: HO + SO[0][0].length
+       }
+     }
+ 
+     function aM(OO, DO) {
+       var MO;
+       return null === (MO = kM(OO, DO)) || void 0 === MO ? void 0 : MO.line
+     }
+ 
+     function QM(OO, DO) {
+       const MO = kM(OO.code, DO);
+ ... (146 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L564-L577` → after: `L1097-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1097-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L1097-L1259) · [Before (L564-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L564-L577)

```diff
-         }), [EI, gI, wI, mI]);
-         const uI = (0, pI.useRef)(null);
-         return (0, pI.useLayoutEffect)((() => {
-           if (null === iI) return;
-           const II = uI.current;
-           if (uI.current = mI, !1 !== II || !mI) return;
-           const JI = gI.current,
-             pI = wI.current,
-             rI = MI.current,
-             EI = null === rI || void 0 === rI ? void 0 : rI.querySelector(".AchievementCabinetBadge.Picked");
-           if (JI && pI && rI && EI) {
-             const II = EI.getBoundingClientRect(),
-               iI = rI.getBoundingClientRect().top - II.top;
-             iI > 0 && iI < OI(JI, pI) + II.height && (rI.scrollTop -= iI)
+         }(DO.ran, DO.changes, TO.line);
+         return SO ? [{
+           ...TO,
+           path: OO,
+           lineNow: MO.lineAt(SO.pos).number,
+           stale: SO.stale || DO.lostEdits
+         }] : []
+       }))
+     }
+ 
+     function RM(OO) {
+       return JSON.stringify(OO.map((OO => {
+         let {
+           line: DO,
+           kind: MO,
+           anchor: TO,
+ ... (147 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L579-L630` → after: `L1261-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1261-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L1261-L1268) · [Before (L579-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L579-L630)

```diff
-         }), [gI, wI, MI, mI, iI]), mI
-       }({
-         cabinet: NI,
-         column: cI,
-         showcase: nI,
-         shelves: ZI
-       }, oI && JI.showcase.length > 0), tI = (0, pI.useMemo)((() => (0, KI.f)(JI, AI)), [JI, AI]), {
-         after: YI
-       } = (0, MI.e)(ZI, "y", `${bI}|${sI}|${tI.length>0}`), {
-         saveShowcase: RI
-       } = iI, QI = (0, yI.g)(), UI = (0, SI.e)(JI.showcase, RI && !QI ? II => {
-         RI(II).catch((II => {
-           console.warn("Couldn't save the achievement showcase", II)
-         }))
-       } : null, ZI), lI = (0, pI.useMemo)((() => VI.map((II => ({
-         set: II,
- ... (36 more removed lines; see GitHub link above)
+         }, IO.set(OO, DO)), DO
+       }
+       const kO = eO.q.fromClass(class {
+         constructor(OO) {
+           this.view = OO, this.eS = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = OO => {
+             const DO = this.view.state.field(HO).openLine;
+             this.view.dispatch({
+               effects: sM.of(DO === OO ? null : OO)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L633-L643` → after: `L1273-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1273-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L1273-L1278) · [Before (L633-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L633-L643)

```diff
-         }), []),
-         wJ = (0, pI.useCallback)((II => {
-           var JI, iI, pI;
-           const rI = lI.find((JI => JI.set.scope === II)).badges,
-             mI = null !== (JI = (0, uI.n)(rI)) && void 0 !== JI ? JI : null === (iI = rI[0]) || void 0 === iI ? void 0 : iI.key;
-           mI && (HI(mI), IJ(null)), iJ(!1), null === (pI = qI.current.get(II)) || void 0 === pI || pI.scrollIntoView({
-             block: "start",
-             behavior: "smooth"
-           })
-         }), [lI]),
-         MJ = (0, pI.useCallback)((() => {
+         }
+         update(DO) {
+           const MO = DO.state.field(HO);
+           (DO.docChanged || DO.viewportChanged || DO.startState.field(HO) !== MO) && (this.eS = this.chips()), DO.docChanged && this.schedule(), SO.set(OO, MO)
+         }
+         destroy() {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L645-L647` → after: `L1280-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1280-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L1280-L1315) · [Before (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L645-L647)

```diff
-           iJ(!1), null === (II = hI.current) || void 0 === II || II.scrollIntoView({
-             block: "start",
-             behavior: "smooth"
+           window.clearTimeout(null !== (OO = this.timer) && void 0 !== OO ? OO : void 0), this.unsubscribe()
+         }
+         chips() {
+           const {
+             state: OO
+           } = this.view, DO = [... function(OO, DO, MO) {
+             const TO = OO.filter(DO).sort(((OO, DO) => PM(DO) - PM(OO) || OO.line - DO.line));
+             return new Set(TO.slice(0, MO))
+           }(OO.field(HO).placed, (DO => {
+             const {
+               from: MO,
+               to: TO
+             } = OO.doc.line(DO.lineNow);
+             return this.view.HMO.some((OO => OO.from <= TO && OO.to >= MO))
+           }), CM)].map((DO => eO.b.widget({
+             widget: new jM(DO, this.toggle),
+ ... (20 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L649-L658` → after: `L1317-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1317-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L1317-L1385) · [Before (L649-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L649-L658)

```diff
-         }), []),
-         uJ = oI && (0, PI.jsxs)("div", {
-           ...UI.row(),
-           ref: nI,
-           className: "AchievementCabinetShowcase",
-           children: [Array.from({
-             length: EI.e
-           }, ((II, iI) => {
-             const pI = iI < JI.showcase.length ? (0, jI.g)(JI, JI.showcase[iI]) : null,
-               rI = UI.slot(iI, null !== pI),
+         }
+       }, {
+         provide: OO => eO.j.eS.of((DO => {
+           var MO, TO;
+           return null !== (MO = null === (TO = DO.plugin(OO)) || void 0 === TO ? void 0 : TO.eS) && void 0 !== MO ? MO : eO.b.none
+         }))
+       });
+       return [HO, kO, (0, eO.F)({
+         class: "cm-codeNotesGutter",
+         markers: OO => {
+           const {
+             doc: DO
+           } = OO.state, MO = OO.state.field(HO).placed.map((OO => new eM(OO).range(DO.line(OO.lineNow).from)));
+           return jO.u.of(MO, !0)
+         },
+         initialSpacer: () => new eM(null),
+ ... (53 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L660-L665` → after: `L1387-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1387-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L1387-L1404) · [Before (L660-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L660-L665)

```diff
-                 ...rI.props,
-                 className: mI()("AchievementCabinetShowcaseSlot", {
-                   Dragged: rI.dragged,
-                   DropTarget: rI.target,
-                   DropOver: rI.over
-                 })
+                 label: MO.name,
+                 info: () => {
+                   var OO;
+                   const DO = PO().displayPartsToString(null === (OO = XO()) || void 0 === OO ? void 0 : OO.documentation);
+                   return DO ? document.createTextNode(DO) : null
+                 },
+                 apply: OO => {
+                   OO.dispatch({
+                     changes: {
+                       from: gO,
+                       to: zO,
+                       insert: EO
+                     },
+                     selection: {
+                       anchor: gO + EO.length
+                     }
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L667-L777` → after: `L1406-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1406-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L1406-L1570) · [Before (L667-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L667-L777)

```diff
-             return pI ? (0, PI.jsx)("button", {
-               ...EI,
-               type: "button",
-               onClick: II => {
-                 gJ(pI.key, sI ? null : II.currentTarget)
-               },
-               children: (0, PI.jsx)(kI.b, {
-                 scope: pI.scope,
-                 id: pI.id,
-                 locked: !1
-               })
-             }, iI) : (0, PI.jsx)("span", {
-               ...EI
-             }, iI)
-           })), (0, PI.jsx)("span", {
-             className: "AchievementCabinetShowcaseLabel",
- ... (95 more removed lines; see GitHub link above)
+             return WM.set(pO, {
+               details: XO,
+               whenVisible: kO,
+               knownType: TO,
+               typeKey: `${MO.name}\0${null!==(aO=MO.source)&&void 0!==aO?aO:""}`
+             }), pO
+           }))
+         }
+       }
+     }
+     const NM = {
+       position: 80,
+       render(OO) {
+         const DO = WM.get(OO);
+         if (!DO) return null;
+         const MO = document.createElement("span");
+ ... (149 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L779-L780` → after: `L1572-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1572-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L1572-L1862) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L779-L780)

```diff
-             onClose: () => {
-               iJ(!1)
+             MO = HO.displayParts.findIndex((OO => "punctuation" === OO.kind && "(" === OO.text)); - 1 !== MO && (DO.prefixDisplayParts = HO.displayParts.slice(0, MO + 1), HO.displayParts = HO.displayParts.slice(MO + 1));
+           const TO = HO.displayParts.findLastIndex((OO => "punctuation" === OO.kind && ")" === OO.text)); - 1 !== TO && (DO.suffixDisplayParts = HO.displayParts.slice(TO), HO.displayParts = HO.displayParts.slice(0, TO));
+           let SO = 0,
+             kO = [];
+           for (const IO of HO.displayParts)
+             if (qM.has(IO.text) ? SO++ : hM.has(IO.text) && SO--, "lineBreak" !== IO.kind) {
+               if ("space" === IO.kind) {
+                 if (0 === kO.length) continue;
+                 kO.push({
+                   kind: "space",
+                   text: " "
+                 })
+               } else kO.push(IO);
+               0 === SO && "," === IO.text && (DO.parameters.push({
+                 displayParts: kO
+               }), kO = [])
+ ... (275 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L782-L785` → after: `L1864-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1864-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/366.js#L1864-L2088) · [Before (L782-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/366.js#L782-L785)

```diff
-             nowMs: AI
-           }, EJ.key)]
-         })]
-       })
+             provide: OO => HO.w.computeN([OO], (DO => DO.field(OO)))
+           }), (0, HO.u)(nM(OO, WD)), (0, XO.f)(VM(DO, OO, WD)), HO.q.fromClass(class {
+             constructor(OO) {
+               this.view = OO, this.searchPanel = null
+             }
+             update(OO) {
+               const DO = OO.view.dom.querySelector(".cm-search");
+               if (DO !== this.searchPanel) {
+                 if (this.searchPanel = DO, !this.searchPanel) return;
+                 this.searchPanel.addEventListener("keydown", (OO => {
+                   "Escape" === OO.key && (0, xO.c)(this.view), OO.stopPropagation()
+                 }))
+               }
+             }
+           })];
+         var kO;
+ ... (209 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/367.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/367.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L38` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L54) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L38)

```diff
-   46266: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       LegacyShaderPackCategory: () => AI
-     });
-     var pI = iI(66),
-       rI = iI(2008),
-       mI = iI(1566),
-       EI = iI(114),
-       gI = iI(9864),
-       wI = iI(1042),
-       MI = iI(5828),
-       uI = iI(9895),
-       xI = iI(9885),
-       kI = iI(5850),
-       eI = iI(9891),
-       PI = iI(5853),
- ... (19 more removed lines; see GitHub link above)
+   55478: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => WD,
+       h: () => sD,
+       j: () => pD,
+       n: () => kO,
+       r: () => fD,
+       v: () => aO,
+       y: () => gD
+     });
+     var TO = MO(55481),
+       SO = MO(55489),
+       HO = MO(55507);
+     class IO {
+       constructor(OO, DO, MO, TO) {
+         this.state = OO, this.pos = DO, this.explicit = MO, this.view = TO, this.abortListeners = [], this.abortOnDocChange = !1
+ ... (35 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L41` → after: `L57-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L57-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L57-L95) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L41)

```diff
-       return null !== II && void 0 === II.preset ? II : null
+       let DO = OO.map((OO => "string" == typeof OO ? {
+           label: OO
+         } : OO)),
+         [MO, TO] = DO.every((OO => /^\w+$/.test(OO.label))) ? [/\w*$/, /\w+$/] : function(OO) {
+           let DO = Object.create(null),
+             MO = Object.create(null);
+           for (let {
+               label: SO
+             }
+             of OO) {
+             DO[SO[0]] = !0;
+             for (let OO = 1; OO < SO.length; OO++) MO[SO[OO]] = !0
+           }
+           let TO = uO(DO) + uO(MO) + "*$";
+           return [new RegExp("^" + TO), new RegExp(TO)]
+         }(DO);
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L47-L62` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L105-L109) · [Before (L47-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L47-L62)

```diff
-         setApplySettingsCallback: iI
-       } = II;
-       const {
-         t: AI
-       } = (0, mI.D)(), VI = (0, qI.h)(), [bI, WI] = (0, pI.useState)(null), [GI, jI] = (0, pI.useState)(null), [oI, fI] = (0, pI.useState)(null), [sI, tI] = (0, pI.useState)(null), [SI] = (0, pI.useState)(wI.m), [TI, dI] = (0, pI.useState)(!1), [aI, OI] = (0, pI.useState)(!0), [Y … [truncated]
-         loading: vI,
-         error: zI,
-         setError: BI,
-         onFiles: IJ
-       } = (0, HI.f)((async II => {
-         const JI = await (0, gI.loadPageShaderPackCompiler)();
-         if (!JI) return void BI(AI("shaderPack:compilerUnavailable"));
-         fI(JI);
-         const iI = (0, uI.toStoredShaderPack)(II, await (0, xI.i)(JI, II.files));
-         (0, PI.noteShaderPackChosen)(), await (0, uI.saveShaderPack)(iI, JI) ? (jI(null), WI(iI), JJ(bI, iI, JI)) : BI(AI("shaderPack:saveFailed"))
-       }));
+         source: TO
+       } = OO, SO = DO && "^" != TO[0], HO = "$" != TO[TO.length - 1];
+       return SO || HO ? new RegExp(`${SO?"^":""}(?:${TO})${HO?"$":""}`, null !== (MO = OO.flags) && void 0 !== MO ? MO : OO.ignoreCase ? "i" : "") : OO
+     }
+     const zO = TO.d.define();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L64-L65` → after: `L111-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L111-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L111-L131) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L64-L65)

```diff
-       function JJ(II, JI, pI) {
-         (0, hI.e)(II, JI, (0, MI.b)(), pI) && ((0, MI.c)(), iI((() => LI.l)))
+     function EO(OO, DO, MO, SO) {
+       let {
+         main: HO
+       } = OO.selection, IO = MO - HO.from, uO = SO - HO.from;
+       return {
+         ...OO.changeByRange((kO => {
+           if (kO != HO && MO != SO && OO.sliceDoc(kO.from + IO, kO.from + uO) != OO.sliceDoc(MO, SO)) return {
+             range: kO
+           };
+           let aO = OO.toText(DO);
+           return {
+             changes: {
+               from: kO.from + IO,
+               to: SO == HO.from ? kO.to : kO.from + uO,
+               insert: aO
+             },
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L67-L74` → after: `L133-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L133-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L133-L152) · [Before (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L67-L74)

```diff
-       async function iJ(II, JI) {
-         OI(!0), lI(II), BI(null), (0, PI.noteShaderPackChosen)();
-         try {
-           await JI()
-         } catch (iI) {
-           console.error("Failed to change the shader pack", iI), BI(AI("shaderPack:unexpectedError"))
-         } finally {
-           OI(!1), lI(null)
+     }
+     const PO = new WeakMap;
+ 
+     function xO(OO) {
+       if (!Array.isArray(OO)) return OO;
+       let DO = PO.get(OO);
+       return DO || PO.set(OO, DO = kO(OO)), DO
+     }
+     const XO = TO.y.define(),
+       pO = TO.y.define();
+     class wO {
+       constructor(OO) {
+         this.pattern = OO, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
+         for (let DO = 0; DO < OO.length;) {
+           let MO = (0, TO.G)(OO, DO),
+             SO = (0, TO.K)(MO);
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L76-L87` → after: `L154-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L154-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L154-L778) · [Before (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L76-L87)

```diff
-       }(0, pI.useEffect)((() => {
-         let II = !1;
-         return async function() {
-           const JI = (0, EI.hasUsableWebGpuAdapter)(),
-             [iI, pI] = await Promise.all([(0, kI.i)(), (0, uI.loadOwnShaderPack)()]);
-           if (II) return;
-           WI(iI), jI(pI), RI(!0), OI(!1);
-           const rI = null !== iI ? (0, gI.loadPageShaderPackCompiler)() : null,
-             mI = await JI;
-           if (II) return;
-           tI(mI), mI || (0, nI.g)().then((JI => {
-             II || dI(JI)
+         this.astral = OO.length != this.chars.length
+       }
+       ret(OO, DO) {
+         return this.score = OO, this.matched = DO, this
+       }
+       match(OO) {
+         if (0 == this.pattern.length) return this.ret(-100, []);
+         if (OO.length < this.pattern.length) return null;
+         let {
+           chars: DO,
+           folded: MO,
+           any: SO,
+           precise: HO,
+           byWord: IO
+         } = this;
+         if (1 == DO.length) {
+ ... (609 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L89-L100` → after: `L780-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L780-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L780-L794) · [Before (L89-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L89-L100)

```diff
-           const wI = await rI;
-           if (II) return;
-           if (fI(wI), null === iI || null === wI) return;
-           const MI = await (0, eI.withCurrentPreset)(iI, wI),
-             PI = mI && !(0, yI.d)() && (0, uI.shaderPackNeedsCheck)(MI, wI) ? await (0, xI.f)(MI, wI) : MI;
-           II || PI === iI || WI((II => II === iI ? PI : II))
-         }().catch((JI => {
-           console.error("Failed to load the stored shader pack", JI), II || BI(AI("shaderPack:unexpectedError"))
-         })).finally((() => {
-           II || (OI(!1), RI(!1))
-         })), () => {
-           II = !0
+           for (let uO = 0; uO < this.running.length; uO++) {
+             let DO = this.running[uO];
+             if (TO || DO.context.abortOnDocChange && OO.docChanged || DO.updates.length + OO.transactions.length > 50 && Date.now() - DO.time > 1e3) {
+               for (let OO of DO.context.abortListeners) try {
+                 OO()
+               } catch (IO) {
+                 (0, SO._)(this.view.state, IO)
+               }
+               DO.context.abortListeners = null, this.running.splice(uO--, 1)
+             } else DO.updates.push(...OO.transactions)
+           }
+           this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), OO.transactions.some((OO => OO.effects.some((OO => OO.is(XO))))) && (this.pendingStart = !0);
+           let HO = this.pendingStart ? 50 : MO.activateOnTypingDelay;
+           if (this.debounceUpdate = DO.active.some((OO => OO.isPending && !this.running.some((DO => DO.active.source == OO.source)))) ? setTimeout((() => this.startUpdate()), HO) : -1, 0 != this.composing)
+             for (let SO of OO.transactions) SO.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && SO.selection && (this.composing = 3)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L102-L111` → after: `L796-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L796-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L796-L1179) · [Before (L102-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L102-L111)

```diff
-       }), []);
-       const pJ = null !== UI && void 0 !== UI ? UI : aI ? null : (0, hI.i)(bI),
-         rJ = NI(bI),
-         mJ = null !== rJ && void 0 !== rJ ? rJ : GI,
-         EJ = {
-           checking: YI,
-           webGpuUsable: sI,
-           changePending: (0, MI.b)(),
-           compiler: oI,
-           t: AI
+         startUpdate() {
+           this.debounceUpdate = -1, this.pendingStart = !1;
+           let {
+             state: OO
+           } = this.view, DO = OO.field(rO);
+           for (let MO of DO.active) MO.isPending && !this.running.some((OO => OO.active.source == MO.source)) && this.startQuery(MO);
+           this.running.length && DO.open && DO.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ZO).updateSyncTime))
+         }
+         startQuery(OO) {
+           let {
+             state: DO
+           } = this.view, MO = LO(DO), TO = new IO(DO, MO, OO.explicit, this.view), HO = new FO(OO, TO);
+           this.running.push(HO), Promise.resolve(OO.source(TO)).then((OO => {
+             HO.context.aborted || (HO.done = OO || null, this.scheduleAccept())
+           }), (OO => {
+             this.view.dispatch({
+ ... (368 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L113-L151` → after: `L1181-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L1181-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L1181-L1330) · [Before (L113-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L113-L151)

```diff
-       return (0, CI.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, CI.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: AI("shaderPack:intro")
-         }), (0, CI.jsx)(XI.e, {
-           value: pJ,
-           onChange: function(II) {
-             const JI = (0, hI.i)(bI);
-             II !== JI && ("custom" === II && null === GI || (0, KI.reportAnalyticsClick)({
-               id: FI[II],
-               value: JI
-             }), "custom" !== II ? function(II) {
-               iJ(II, (async () => {
-                 let JI = oI,
-                   iI = null;
- ... (23 more removed lines; see GitHub link above)
+         if (uO.length && (aO.selection = ID(uO, 0)), uO.some((OO => OO.field > 0))) {
+           let DO = new MD(uO, 0),
+             MO = aO.effects = [TD.of(DO)];
+           void 0 === OO.state.field(HD, !1) && MO.push(TO.y.appendConfig.of([HD, LD, zD, VO]))
+         }
+         OO.dispatch(OO.state.update(aO))
+       }
+     }
+ 
+     function kD(OO) {
+       return DO => {
+         let {
+           state: MO,
+           dispatch: TO
+         } = DO, SO = MO.field(HD, !1);
+         if (!SO || OO < 0 && 0 == SO.active) return !1;
+ ... (134 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L153-L195` → after: `L1332-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L1332-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L1332-L1394) · [Before (L153-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L153-L195)

```diff
-                 }
-               } else BI(AI("shaderPack:saveFailed"))
-             })) : VI(DI.Y))
-           },
-           busy: aI || vI,
-           presetsDisabled: YI || !0 !== sI,
-           onlyNone: QI,
-           ownPackName: null !== (JI = null === mJ || void 0 === mJ ? void 0 : mJ.manifest.name) && void 0 !== JI ? JI : null,
-           t: AI
-         }), QI ? (0, CI.jsx)("div", {
-           className: "SettingsBoxWarning",
-           children: AI(null !== bI ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
-         }) : !1 === sI && (0, CI.jsx)("div", {
-           className: "SettingsBoxWarning",
-           children: AI(SI ? "shaderPack:needsWebGpuDisabledUntilRestart" : TI ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
-         }), null !== zI && (0, CI.jsxs)("div", {
- ... (27 more removed lines; see GitHub link above)
+               }
+               return {
+                 range: HO = OO
+               }
+             }));
+           return HO || MO(DO.update(IO, {
+             scrollIntoView: !0,
+             userEvent: "delete.backward"
+           })), !HO
+         }
+       }];
+ 
+     function AD(OO, DO) {
+       let MO = !1;
+       return OO.field(XD).between(0, OO.doc.length, (OO => {
+         OO == DO && (MO = !0)
+ ... (47 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L197-L203` → after: `L1396-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L1396-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/367.js#L1396-L1626) · [Before (L197-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/367.js#L197-L203)

```diff
-           paused: QI,
-           ...EJ
-         }), (0, CI.jsx)(HI.d, {
-           busy: aI || vI || YI,
-           disabled: aI || vI || YI || !0 !== sI || QI,
-           onFiles: IJ
-         })]
+           range: TO.i.cursor(DO.head + MO.length)
+         } : SO = {
+           range: DO
+         }));
+       return SO ? null : OO.update(HO, {
+         scrollIntoView: !0,
+         userEvent: "input.type"
+       })
+     }
+ 
+     function yD(OO, DO, MO, SO) {
+       let IO = SO.stringPrefixes || ED.stringPrefixes,
+         uO = null,
+         kO = OO.changeByRange((SO => {
+           if (!SO.empty) return {
+             changes: [{
+ ... (215 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/368.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/368.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L6)

```diff
-   46272: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       LegacyLobbyManageView: () => NI
+   55481: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => pD,
+       e: () => YO,
+       ChangeSet: () => WO,
+       g: () => yD,
+       i: () => cO,
+       k: () => fD,
+       l: () => mO,
+       m: () => iO,
+       n: () => SD,
+       u: () => cD,
+       r: () => JD,
+       v: () => lD,
+       y: () => ZD,
+       A: () => GO,
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L8-L42` → after: `L30-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L30-L40) · [Before (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L8-L42)

```diff
-     var pI = iI(66),
-       rI = iI(2048),
-       mI = iI(42792),
-       EI = iI(4398),
-       gI = iI(4405),
-       wI = iI(42649),
-       MI = iI(1427),
-       uI = iI.n(MI),
-       xI = iI(1566),
-       kI = iI(1908),
-       eI = iI(2021),
-       PI = iI(5605),
-       DI = iI(5158),
-       LI = iI(45180);
-     var XI = iI(45185),
-       HI = iI(45207),
- ... (19 more removed lines; see GitHub link above)
+     let TO = [],
+       SO = [];
+ 
+     function HO(OO) {
+       if (OO < 768) return !1;
+       for (let DO = 0, MO = TO.length;;) {
+         let HO = DO + MO >> 1;
+         if (OO < TO[HO]) MO = HO;
+         else {
+           if (!(OO >= SO[HO])) return !0;
+           DO = HO + 1
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L44-L71` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L42-L44) · [Before (L44-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L44-L71)

```diff
-       },
-       yI = 5,
-       cI = (0, pI.memo)((function(II) {
-         let {
-           page: JI,
-           manage: iI,
-           leaderboard: rI,
-           focusRequest: mI,
-           onFocused: EI,
-           ruleRowsShown: gI
-         } = II;
-         return "leaderboard" === JI ? (0, ZI.jsx)(pI.Suspense, {
-           fallback: (0, ZI.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, ZI.jsx)(eI.d, {})
-           }),
- ... (12 more removed lines; see GitHub link above)
+         if (DO == MO) return !1
+       }
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L74-L87` → after: `L47-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L47-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L47-L92) · [Before (L74-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L74-L87)

```diff
-       let {
-         page: JI
-       } = II;
-       const {
-         t: iI
-       } = (0, xI.D)(), pI = KI[JI];
-       return (0, ZI.jsxs)(ZI.Fragment, {
-         children: [(0, ZI.jsx)(kI.d, {
-           name: pI.icon
-         }), " ", (0, ZI.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: iI(pI.title)
-         })]
-       })
+       return OO >= 127462 && OO <= 127487
+     }(() => {
+       let OO = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+       for (let DO = 0, MO = 0; DO < OO.length; DO++)(DO % 2 ? SO : TO).push(MO += OO[DO])
+     })();
+     const uO = 8205;
+ 
+     function kO(OO, DO) {
+       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? aO : QO)(OO, DO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     }
+ 
+     function aO(OO, DO, MO) {
+       if (DO == OO.length) return DO;
+       DO && gO(OO.charCodeAt(DO)) && zO(OO.charCodeAt(DO - 1)) && DO--;
+       let TO = LO(OO, DO);
+       for (DO += EO(TO); DO < OO.length;) {
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L91-L124` → after: `L96-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L96-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L96-L418) · [Before (L91-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L91-L124)

```diff
-       var JI;
-       const {
-         t: iI
-       } = (0, xI.D)(), {
-         pages: mI,
-         landing: EI
-       } = II, gI = (0, pI.useRef)(null), wI = (0, pI.useRef)(null), MI = (0, pI.useRef)(null), kI = (0, pI.useRef)(new Map), [eI, XI] = (0, pI.useState)(null), HI = (0, pI.useRef)(eI), qI = (0, pI.useRef)(0), [CI, FI] = (0, pI.useState)(mI[0]), NI = null !== eI && void 0 !== eI ? … [truncated]
-         const JI = (0, hI.b)((0, hI.c)(II.manage.state.rules, (II => II.value)));
-         return Math.max(1, Math.ceil(JI.length / yI))
-       })), WI = VI.flatMap((II => "rules" === II ? Array(bI).fill(II) : [II])), GI = (0, LI.b)(1, WI.length), jI = WI.slice(0, GI), oI = new Set(jI), fI = GI < WI.length, sI = fI ? jI.filter((II => "rules" === II)).length * yI : 1 / 0, tI = (0, pI.useRef)(II.focusRequest);
-       tI.current = II.focusRequest;
-       const SI = II => {
-           HI.current = II, XI(II)
-         },
-         TI = () => {
-           var II, JI;
- ... (18 more removed lines; see GitHub link above)
+       return OO >= 56320 && OO < 57344
+     }
+ 
+     function zO(OO) {
+       return OO >= 55296 && OO < 56320
+     }
+ 
+     function EO(OO) {
+       return OO < 65536 ? 1 : 2
+     }
+     class PO {
+       lineAt(OO) {
+         if (OO < 0 || OO > this.length) throw new RangeError(`Invalid position ${OO} in document of length ${this.length}`);
+         return this.lineInner(OO, !1, 1, 0)
+       }
+       line(OO) {
+ ... (307 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L126-L179` → after: `L420-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L420-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L420-L1072) · [Before (L126-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L126-L179)

```diff
-           }), SI(II), dI(II)
-         },
-         OI = () => {
-           var II, JI;
-           const iI = gI.current,
-             pI = iI.getBoundingClientRect().top + (null !== (II = null === (JI = MI.current) || void 0 === JI ? void 0 : JI.offsetHeight) && void 0 !== II ? II : 0),
-             rI = mI.map((II => {
-               var JI, iI;
-               return (null !== (JI = null === (iI = kI.current.get(II)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().top) && void 0 !== JI ? JI : 1 / 0) - pI
-             })),
-             EI = !fI && iI.scrollTop + iI.clientHeight >= iI.scrollHeight - 1;
-           FI(mI[function(II, JI) {
-             if (JI) return II.length - 1;
-             const iI = II.findLastIndex((II => II <= 1));
-             return Math.max(0, iI)
-           }(rI, EI)])
- ... (38 more removed lines; see GitHub link above)
+           } = this.inner.next(OO);
+         return DO && this.afterBreak ? (this.value = "", this.afterBreak = !1) : DO ? (this.done = !0, this.value = "") : MO ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = TO, this.afterBreak = !1), this
+       }
+       get lineBreak() {
+         return !1
+       }
+     }
+     "undefined" != typeof Symbol && (PO.prototype[Symbol.iterator] = function() {
+       return this.iter()
+     }, CO.prototype[Symbol.iterator] = ZO.prototype[Symbol.iterator] = KO.prototype[Symbol.iterator] = function() {
+       return this
+     });
+     class UO {
+       constructor(OO, DO, MO, TO) {
+         this.from = OO, this.to = DO, this.number = MO, this.text = TO
+       }
+ ... (637 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L181-L184` → after: `L1074-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L1074-L1077) · [Before (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L181-L184)

```diff
-         onFocus: II => {
-           var JI;
-           const iI = null === HI.current ? null : kI.current.get(HI.current);
-           !iI || iI.contains(II.target) || null !== (JI = MI.current) && void 0 !== JI && JI.contains(II.target) || YI()
+         update(OO, MO) {
+           if (!vO(OO, HO)) return 0;
+           let TO = uO(OO);
+           return DO.compare(TO, OO.values[IO]) ? 0 : (OO.values[IO] = TO, 1)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L186-L234` → after: `L1079-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1079-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L1079-L1123) · [Before (L186-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L186-L234)

```diff
-         children: [mI.length > 1 && (0, ZI.jsx)("div", {
-           ref: MI,
-           className: "LobbyManageChips",
-           children: (0, ZI.jsx)(DI.c, {
-             options: mI.map((II => ({
-               value: II,
-               label: (0, ZI.jsx)(nI, {
-                 page: II
-               }),
-               ariaLabel: iI(KI[II].title)
-             }))),
-             value: NI,
-             padTabs: "2",
-             ariaLabel: iI("lobbyManageEntry:manageLobby"),
-             reselectable: !0,
-             onChange: aI
- ... (33 more removed lines; see GitHub link above)
+         reconfigure(OO, SO) {
+           let HO = vO(OO, TO),
+             kO = SO.config.facets[DO.id],
+             aO = SO.facet(DO);
+           if (kO && !HO && FO(MO, kO)) return OO.values[IO] = aO, 0;
+           let QO = uO(OO);
+           return DO.compare(QO, aO) ? (OO.values[IO] = aO, 0) : (OO.values[IO] = QO, 1)
+         }
+       }
+     }
+     const bO = mO.define({
+       static: !0
+     });
+     class GO {
+       constructor(OO, DO, MO, TO, SO) {
+         this.id = OO, this.createF = DO, this.updateF = MO, this.compareF = TO, this.spec = SO, this.provides = void 0
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L236` → after: `L1125-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1125-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L1125-L1128) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L236)

```diff
-       })
+       }
+       get extension() {
+         return this
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L240-L242` → after: `L1136-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1136-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L1136-L1296) · [Before (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L240-L242)

```diff
-       return void 0 === (null === II || void 0 === II ? void 0 : II.page) ? null : {
-         page: II.page,
-         seq: II.seq
+       return DO => new HD(DO, OO)
+     }
+     const SD = {
+       highest: TD(0),
+       high: TD(MD),
+       default: TD(DD),
+       low: TD(OD),
+       lowest: TD(nO)
+     };
+     class HD {
+       constructor(OO, DO) {
+         this.inner = OO, this.prec = DO
+       }
+     }
+     class ID {
+       of(OO) {
+ ... (145 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L247-L273` → after: `L1433-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1433-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L1433-L1562) · [Before (L247-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L247-L273)

```diff
-       let {
-         leaderboard: JI
-       } = II;
-       const iI = (0, wI.b)(),
-         MI = (0, gI.g)((0, mI.d)()),
-         uI = (0, EI.l)(),
-         [xI, kI] = (0, pI.useState)((() => FI(uI))),
-         [eI, PI] = (0, pI.useState)(null);
-       return (0, pI.useEffect)((() => {
-         null === uI && (0, rI.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, pI.useEffect)((() => {
-         null !== uI && (kI((II => (null === II || void 0 === II ? void 0 : II.seq) === uI.seq ? II : FI(uI))), void 0 !== uI.focusName && "players" === uI.page ? PI({
-           name: uI.focusName,
- ... (11 more removed lines; see GitHub link above)
+       return null == OO ? jD : Array.isArray(OO) ? OO : [OO]
+     }
+     var yD = function(OO) {
+       return OO[OO.Word = 0] = "Word", OO[OO.Space = 1] = "Space", OO[OO.Other = 2] = "Other", OO
+     }(yD || (yD = {}));
+     const iD = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
+     let YD;
+     try {
+       YD = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
+     } catch (MM) {}
+ 
+     function WD(OO) {
+       return DO => {
+         if (!/\S/.test(DO)) return yD.Space;
+         if (function(OO) {
+             if (YD) return YD.test(OO);
+ ... (114 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L275` → after: `L1564-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1564-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/368.js#L1564-L2145) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/368.js#L275)

```diff
-       })
+       }
+       static create() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           DO = kD.resolve(OO.extensions || [], new Map),
+           MO = OO.doc instanceof PO ? OO.doc : PO.of((OO.doc || "").split(DO.staticFacet(fD.lineSeparator) || yO)),
+           TO = OO.selection ? OO.selection instanceof cO ? OO.selection : cO.single(OO.selection.anchor, OO.selection.head) : cO.single(0);
+         return JO(TO, MO.length), DO.staticFacet(gD) || (TO = TO.asSingle()), new fD(DO, MO, TO, DO.dynamicSlots.map((() => null)), ((OO, DO) => DO.create(OO)), null)
+       }
+       get tabSize() {
+         return this.facet(fD.tabSize)
+       }
+       get lineBreak() {
+         return this.facet(fD.lineSeparator) || "\n"
+       }
+       get readOnly() {
+         return this.facet(XD)
+ ... (566 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/369.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/369.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L6)

```diff
-   56135: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       default: () => mp
+   55554: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => TO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L8-L1429` → after: `L8-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L8-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/369.js#L8-L1403) · [Before (L8-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/369.js#L8-L1429)

```diff
-     var pI = iI(56138),
-       rI = iI(56184),
-       mI = iI(56192),
-       EI = iI(66),
-       gI = iI(88),
-       wI = iI(56206),
-       MI = iI(56212),
-       uI = iI(7820),
-       xI = iI(56218),
-       kI = iI(2640),
-       eI = iI(56224),
-       PI = iI(56242),
-       DI = iI.n(PI),
-       LI = iI(56197),
-       XI = iI(56204),
-       HI = iI(2021),
- ... (1406 more removed lines; see GitHub link above)
+     const TO = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (1380 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L1431-L1640` → after: `L1405-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L1405-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/369.js#L1405-L1413) · [Before (L1431-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/369.js#L1431-L1640)

```diff
-     class si {
-       constructor() {
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((II => {
-           for (const pI of II) {
-             var JI, iI;
-             if (pI.isIntersecting) null === (JI = this.observer) || void 0 === JI || JI.unobserve(pI.target), null === (iI = this.callbacks.get(pI.target)) || void 0 === iI || iI()
-           }
-         })), this.whenVisible = (II, JI) => {
-           this.observer ? (this.callbacks.set(II, JI), this.observer.observe(II)) : JI()
-         }
-       }
-       disconnect() {
-         var II;
-         null === (II = this.observer) || void 0 === II || II.disconnect()
-       }
-     }
- ... (194 more removed lines; see GitHub link above)
+ }
+ 
+ interface ReadonlyArray<T> {
+     /**
+      * Is an object whose properties have the value 'true'
+      * when they will be absent when used in a 'with' statement.
+      */
+     readonly [Symbol.unscopables]: {
+         [K in keyof readonly any[]]?: boolean;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L1642-L2089` → after: `L1415-L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L1415-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/369.js#L1415-L7448) · [Before (L1642-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/369.js#L1642-L2089)

```diff
-     const pp = mI.f.define(),
-       rp = {
-         lineNumbers: !0,
-         tabSize: 4
-       };
- 
-     function mp(II) {
-       let {
-         isLobbyCode: JI,
-         code: iI,
-         onChange: gI,
-         canEditCode: kI,
-         setTemporaryMessage: PI,
-         onEscape: cI,
-         showTooltips: YI,
-         lightMode: RI,
- ... (432 more removed lines; see GitHub link above)
+ }
+ 
+ interface Map<K, V> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Set<T> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface JSON {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Function {
+     /**
+ ... (6018 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L15642` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L9) · [Before (L4-L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L15642)

```diff
-   56138: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => WJ,
-       i: () => cJ,
-       j: () => HJ,
-       n: () => wI,
-       o: () => GJ,
-       p: () => MI,
-       t: () => kJ
-     });
-     var pI = iI(56141),
-       rI = iI(56148),
-       mI = iI(56160);
-     class EI {
-       constructor(II, JI, iI, pI) {
-         this.state = II, this.pos = JI, this.explicit = iI, this.view = pI, this.abortListeners = [], this.abortOnDocChange = !1
- ... (15623 more removed lines; see GitHub link above)
+   55562: (OO, DO, MO) => {
+     function TO() {
+       return TO = Object.assign ? Object.assign.bind() : function(OO) {
+         for (var DO = 1; DO < arguments.length; DO++) {
+           var MO = arguments[DO];
+           for (var TO in MO)({}).hasOwnProperty.call(MO, TO) && (OO[TO] = MO[TO])
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L15644-L15646` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L11-L12) · [Before (L15644-L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L15644-L15646)

```diff
-         JI = rI.mapped, iI--, pI = rI.selectionsAfter
-       }
-       return pI.length ? [NI.selection(pI)] : bI
+         return OO
+       }, TO.apply(null, arguments)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L15649-L15714` → after: `L35-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L35-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L35-L66) · [Before (L15649-L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L15649-L15714)

```diff
-     function fI(II, JI, iI) {
-       let pI = VI(II.selectionsAfter.length ? II.selectionsAfter.map((II => II.map(JI))) : bI, iI);
-       if (!II.changes) return NI.selection(pI);
-       let rI = II.changes.map(JI),
-         mI = JI.mapDesc(II.changes, !0),
-         gI = II.mapped ? II.mapped.composeDesc(mI) : mI;
-       return new NI(rI, EI.x.mapEffects(II.effects, JI), gI, II.startSelection.map(mI), pI)
-     }
-     const sI = /^(input\.type|delete)($|\.)/;
-     class tI {
-       constructor(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
-         this.done = II, this.undone = JI, this.prevTime = iI, this.prevUserEvent = pI
-       }
-       isolate() {
- ... (50 more removed lines; see GitHub link above)
+     function uO(OO, DO, MO, SO, HO) {
+       void 0 === SO && (SO = {});
+       var IO = TO({}, QO(MO), SO),
+         uO = function(OO, DO, MO, SO, HO) {
+           var IO = [].concat(DO),
+             uO = zO(OO, MO, SO),
+             kO = uO.compilerHost,
+             aO = uO.updateFile,
+             QO = uO.deleteFile,
+             LO = new Map,
+             gO = 0,
+             EO = TO({}, kO, {
+               getProjectVersion: function() {
+                 return gO.toString()
+               },
+               getCompilationSettings: function() {
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L15716-L15721` → after: `L68-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L68-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L68-L87) · [Before (L15716-L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L15716-L15721)

```diff
-             filter: !1,
-             userEvent: 0 == II ? "undo" : "redo",
-             scrollIntoView: !0
-           })
-         }
-         return null
+             PO = {
+               languageServiceHost: EO,
+               updateFile: function(OO) {
+                 gO++, LO.set(OO.fileName, gO.toString()), IO.includes(OO.fileName) || IO.push(OO.fileName), aO(OO)
+               },
+               deleteFile: function(OO) {
+                 gO++, LO.set(OO.fileName, gO.toString());
+                 var DO = IO.indexOf(OO.fileName); - 1 !== DO && IO.splice(DO, 1), QO(OO)
+               }
+             };
+           return PO
+         }(OO, DO, IO, MO, HO),
+         kO = uO.languageServiceHost,
+         aO = uO.updateFile,
+         LO = uO.deleteFile,
+         gO = MO.createLanguageService(kO),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L15723-L15800` → after: `L89-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L89-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L89-L115) · [Before (L15723-L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L15723-L15800)

```diff
-     }
-     tI.empty = new tI(bI, bI);
-     const SI = [{
-       key: "Mod-z",
-       run: cI,
-       preventDefault: !0
-     }, {
-       key: "Mod-y",
-       mac: "Mod-Shift-z",
-       run: nI,
-       preventDefault: !0
-     }, {
-       linux: "Ctrl-Shift-z",
-       run: nI,
-       preventDefault: !0
-     }, {
- ... (62 more removed lines; see GitHub link above)
+       return {
+         name: "vfs",
+         sys: OO,
+         languageService: gO,
+         getSourceFile: function(OO) {
+           var DO;
+           return null == (DO = gO.getProgram()) ? void 0 : DO.getSourceFile(OO)
+         },
+         createFile: function(OO, DO) {
+           aO(MO.createSourceFile(OO, DO, IO.target, !1))
+         },
+         updateFile: function(OO, DO, TO) {
+           var SO = gO.getProgram().getSourceFile(OO);
+           if (!SO) throw new Error("Did not find a source file for " + OO);
+           var HO = SO.text,
+             IO = null != TO ? TO : MO.createTextSpan(0, HO.length),
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L15816-L15831` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L120) · [Before (L15816-L15831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L15816-L15831)

```diff
-       let JI, iI = II.scrollDOM.clientHeight < II.scrollDOM.scrollHeight - 2,
-         pI = 0,
-         rI = 0;
-       if (iI) {
-         for (let JI of II.state.facet(gI.k.scrollMargins)) {
-           let iI = JI(II);
-           (null === iI || void 0 === iI ? void 0 : iI.top) && (pI = Math.max(null === iI || void 0 === iI ? void 0 : iI.top, pI)), (null === iI || void 0 === iI ? void 0 : iI.bottom) && (rI = Math.max(null === iI || void 0 === iI ? void 0 : iI.bottom, rI))
-         }
-         JI = II.scrollDOM.clientHeight - pI - rI
-       } else JI = (II.dom.ownerDocument.defaultView || window).innerHeight;
-       return {
-         marginTop: pI,
-         marginBottom: rI,
-         selfScroll: iI,
-         height: Math.max(II.defaultLineHeight, JI - 5)
-       }
+       throw new Error("Method '" + OO + "' is not implemented.")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L15835-L15863` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L124-L128) · [Before (L15835-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L15835-L15863)

```diff
-       let iI, pI = iJ(II),
-         {
-           state: rI
-         } = II,
-         mI = TI(rI.selection, (iI => iI.empty ? II.moveVertically(iI, JI, pI.height) : OI(iI, JI)));
-       if (mI.eq(rI.selection)) return !1;
-       if (pI.selfScroll) {
-         let JI = II.coordsAtPos(rI.selection.main.head),
-           EI = II.scrollDOM.getBoundingClientRect(),
-           wI = EI.top + pI.marginTop,
-           MI = EI.bottom - pI.marginBottom;
-         JI && JI.top > wI && JI.bottom < MI && (iI = gI.k.scrollIntoView(mI.main.head, {
-           y: "start",
-           yMargin: JI.top - wI
-         }))
-       }
- ... (13 more removed lines; see GitHub link above)
+       return function() {
+         for (var MO = arguments.length, TO = new Array(MO), SO = 0; SO < MO; SO++) TO[SO] = arguments[SO];
+         var HO = DO.apply(void 0, TO),
+           uO = "string" === typeof HO ? HO.slice(0, 80) + "..." : HO;
+         return IO.apply(void 0, ["> " + OO].concat(TO)), IO("< " + uO), HO
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L15891-L15935` → after: `L131-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L131-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L131-L144) · [Before (L15891-L15935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L15891-L15935)

```diff
-     const uJ = II => MJ(II, !RI(II)),
-       xJ = II => MJ(II, RI(II));
- 
-     function kJ(II, JI) {
-       return wJ(II, (iI => II.moveByGroup(iI, JI)))
-     }
- 
-     function eJ(II, JI) {
-       return wJ(II, (iI => II.moveVertically(iI, JI)))
-     }
-     const PJ = II => eJ(II, !1),
-       DJ = II => eJ(II, !0);
- 
-     function LJ(II, JI) {
-       return wJ(II, (iI => II.moveVertically(iI, JI, iJ(II).height)))
-     }
- ... (29 more removed lines; see GitHub link above)
+     var QO = function(OO) {
+         return TO({}, OO.getDefaultCompilerOptions(), {
+           jsx: OO.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+           module: OO.ModuleKind.ESNext,
+           suppressOutputPathCheck: !0,
+           skipLibCheck: !0,
+           skipDefaultLibCheck: !0
+         }, OO.versionMajorMinor && Number(OO.versionMajorMinor.split(".")[0]) >= 6 ? {
+           ignoreDeprecations: "6.0"
+         } : {
+           moduleResolution: OO.ModuleResolutionKind.NodeJs
+         })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L15937-L15945` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L146-L147) · [Before (L15937-L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L15937-L15945)

```diff
-       KJ = II => {
-         let {
-           state: JI,
-           dispatch: iI
-         } = II;
-         return iI(dI(JI, {
-           anchor: JI.selection.main.anchor,
-           head: JI.doc.length
-         })), !0
+       LO = function(OO) {
+         return OO.replace("/", "/lib.").toLowerCase()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L16121-L16326` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L151-L154) · [Before (L16121-L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L16121-L16326)

```diff
-       return JI => {
-         let {
-           state: iI,
-           dispatch: pI
-         } = JI;
-         if (iI.readOnly) return !1;
-         let rI = iI.changeByRange((JI => {
-           let {
-             from: pI,
-             to: rI
-           } = JI, mI = iI.doc.lineAt(pI), gI = !II && pI == rI && function(II, JI) {
-             if (/\(\)|\[\]|\{\}/.test(II.sliceDoc(JI - 1, JI + 1))) return {
-               from: JI,
-               to: JI
-             };
-             let iI, pI = (0, wI.pb)(II).resolveInner(JI),
- ... (190 more removed lines; see GitHub link above)
+       return {
+         args: [],
+         createDirectory: function() {
+           return kO("createDirectory")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L16328-L16554` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L156-L159) · [Before (L16328-L16554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L16328-L16554)

```diff
-         preventDefault: !0
-       }, {
-         key: "Mod-[",
-         run: tJ
-       }, {
-         key: "Mod-]",
-         run: sJ
-       }, {
-         key: "Mod-Alt-\\",
-         run: II => {
-           let {
-             state: JI,
-             dispatch: iI
-           } = II;
-           if (JI.readOnly) return !1;
-           let pI = Object.create(null),
- ... (211 more removed lines; see GitHub link above)
+         directoryExists: aO("directoryExists", (function(DO) {
+           return Array.from(OO.keys()).some((function(OO) {
+             return OO.startsWith(DO)
+           }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L16556-L16703` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L161-L162) · [Before (L16556-L16703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L16556-L16703)

```diff
-         preventDefault: !0
-       }].concat([{
-         key: "Ctrl-b",
-         run: QI,
-         shift: uJ,
-         preventDefault: !0
-       }, {
-         key: "Ctrl-f",
-         run: UI,
-         shift: xJ
-       }, {
-         key: "Ctrl-p",
-         run: IJ,
-         shift: PJ
-       }, {
-         key: "Ctrl-n",
- ... (132 more removed lines; see GitHub link above)
+         exit: function() {
+           return kO("exit")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L16705-L16746` → after: `L164-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L164-L168) · [Before (L16705-L16746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L16705-L16746)

```diff
-         ".cm-content": {
-           caretColor: ui
-         },
-         ".cm-cursor, .cm-dropCursor": {
-           borderLeftColor: ui
-         },
-         "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
-           backgroundColor: Mi
-         },
-         ".cm-panels": {
-           backgroundColor: mi,
-           color: zJ
-         },
-         ".cm-panels.cm-panels-top": {
-           borderBottom: "2px solid black"
-         },
- ... (26 more removed lines; see GitHub link above)
+         fileExists: aO("fileExists", (function(DO) {
+           return OO.has(DO) || OO.has(LO(DO))
+         })),
+         getCurrentDirectory: function() {
+           return "/"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L16748-L16751` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L170-L171) · [Before (L16748-L16751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L16748-L16751)

```diff
-         ".cm-foldPlaceholder": {
-           backgroundColor: "transparent",
-           border: "none",
-           color: "#ddd"
+         getDirectories: function() {
+           return []
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L16753-L16755` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L173-L174) · [Before (L16753-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L16753-L16755)

```diff
-         ".cm-tooltip": {
-           border: "none",
-           backgroundColor: wi
+         getExecutingFilePath: function() {
+           return kO("getExecutingFilePath")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L16757-L16759` → after: `L176-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L176-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L176-L184) · [Before (L16757-L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L16757-L16759)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:before": {
-           borderTopColor: "transparent",
-           borderBottomColor: "transparent"
+         readDirectory: aO("readDirectory", (function(DO) {
+           return "/" === DO ? Array.from(OO.keys()) : []
+         })),
+         readFile: aO("readFile", (function(DO) {
+           var MO;
+           return null != (MO = OO.get(DO)) ? MO : OO.get(LO(DO))
+         })),
+         resolvePath: function(OO) {
+           return OO
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L16761-L16763` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L186-L189) · [Before (L16761-L16763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L16761-L16763)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:after": {
-           borderTopColor: wi,
-           borderBottomColor: wi
+         newLine: "\n",
+         useCaseSensitiveFileNames: !0,
+         write: function() {
+           return kO("write")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L16765-L16920` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L191-L192) · [Before (L16765-L16920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L16765-L16920)

```diff
-         ".cm-tooltip-autocomplete": {
-           "& > ul > li[aria-selected]": {
-             backgroundColor: Ei,
-             color: zJ
-           }
-         }
-       }, {
-         dark: !0
-       }),
-       ki = wI.c.define([{
-         tag: RJ.n.keyword,
-         color: ri
-       }, {
-         tag: [RJ.n.name, RJ.n.deleted, RJ.n.character, RJ.n.propertyName, RJ.n.macroName],
-         color: UJ
-       }, {
- ... (140 more removed lines; see GitHub link above)
+         writeFile: function(DO, MO) {
+           OO.set(DO, MO)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L16922-L17027` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L194-L195) · [Before (L16922-L17027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L16922-L17027)

```diff
-         "& .cm-scroller": {
-           height: "100% !important"
-         }
-       }), oI = gI.k.updateListener.of((II => {
-         if (II.docChanged && "function" === typeof pI && !II.transactions.some((II => II.annotation(Hi)))) {
-           WI.current ? WI.current.reset() : (WI.current = new Di((() => {
-             if (GI.current) {
-               var II = GI.current;
-               GI.current = null, II()
-             }
-             WI.current = null
-           }), 200), ("undefined" === typeof window ? new Li : (Xi || (Xi = new Li), Xi)).add(WI.current));
-           var JI = II.state.doc.toString();
-           pI(JI, II)
-         }
-         rI && rI((II => ({
- ... (90 more removed lines; see GitHub link above)
+         deleteFile: function(DO) {
+           OO.delete(DO)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L17160-L17213` → after: `L200-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L200-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/370.js#L200-L218) · [Before (L17160-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/370.js#L17160-L17213)

```diff
-         function rI(II, JI, mI, EI) {
-           let gI = [],
-             wI = /^@(\w+)\b/.exec(II[0]),
-             MI = wI && "keyframes" == wI[1];
-           if (wI && null == JI) return mI.push(II[0] + ";");
-           for (let iI in JI) {
-             let EI = JI[iI];
-             if (/&/.test(iI)) rI(iI.split(/,\s*/).map((JI => II.map((II => JI.replace(/&/, II))))).reduce(((II, JI) => II.concat(JI))), EI, mI);
-             else if (EI && "object" == typeof EI) {
-               if (!wI) throw new RangeError("The value of a property (" + iI + ") should be a primitive value.");
-               rI(pI(iI), EI, gI, MI)
-             } else null != EI && gI.push(iI.replace(/_.*/, "").replace(/[A-Z]/g, (II => "-" + II.toLowerCase())) + ": " + EI + ";")
-           }(gI.length || MI) && mI.push((!iI || wI || EI ? II : II.map(iI)).join(", ") + " {" + gI.join(" ") + "}")
-         }
-         for (let mI in II) rI(pI(mI), II[mI], this.rules)
-       }
- ... (38 more removed lines; see GitHub link above)
+     function zO(OO, DO, MO) {
+       var SO = new Map;
+       return {
+         compilerHost: TO({}, OO, {
+           getCanonicalFileName: function(OO) {
+             return OO
+           },
+           getDefaultLibFileName: function() {
+             return "/" + MO.getDefaultLibFileName(DO)
+           },
+           getNewLine: function() {
+             return OO.newLine
+           },
+           getSourceFile: function(TO, HO) {
+             var IO, uO;
+             return SO.get(TO) || (uO = MO.createSourceFile(TO, OO.readFile(TO), null != (IO = null != HO ? HO : DO.target) ? IO : QO(MO).target, !1), SO.set(uO.fileName, uO), uO)
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (171 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L52` → after: `L4-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L4-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L2266) · [Before (L4-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L52)

```diff
-   56141: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => HJ,
-       h: () => bI,
-       ChangeSet: () => WI,
-       i: () => AJ,
-       k: () => TI,
-       l: () => GJ,
-       n: () => OI,
-       o: () => VI,
-       r: () => rJ,
-       v: () => TJ,
-       u: () => dJ,
-       w: () => oJ,
-       x: () => ZJ,
-       z: () => zI,
- ... (33 more removed lines; see GitHub link above)
+   55583: (OO, DO, MO) => {
+     var TO = "/index.js",
+       SO = {};
+     (OO => {
+       var DO = Object.defineProperty,
+         SO = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (OO, MO) => {
+           for (var TO in MO) DO(OO, TO, {
+             get: MO[TO],
+             enumerable: !0
+           })
+         }),
+         HO = {};
+       SO(HO, {
+         ANONYMOUS: () => o7,
+         AccessFlags: () => IH,
+         AssertionLevel: () => wM,
+ ... (2247 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L54-L56` → after: `L2268-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2268-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2268-L2270) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L54-L56)

```diff
-     function wI(II, JI) {
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? MI : uI)(II, JI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
+       function LO(OO) {
+         return void 0 !== OO ? OO.length : 0
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L58-L118` → after: `L2272-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2272-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2272-L2277) · [Before (L58-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L58-L118)

```diff
-     function MI(II, JI, iI) {
-       if (JI == II.length) return JI;
-       JI && kI(II.charCodeAt(JI)) && eI(II.charCodeAt(JI - 1)) && JI--;
-       let pI = xI(II, JI);
-       for (JI += PI(pI); JI < II.length;) {
-         let rI = xI(II, JI);
-         if (pI == gI || rI == gI || iI && mI(rI)) JI += PI(rI), pI = rI;
-         else {
-           if (!EI(rI)) break;
-           {
-             let iI = 0,
-               pI = JI - 2;
-             for (; pI >= 0 && EI(xI(II, pI));) iI++, pI -= 2;
-             if (iI % 2 == 0) break;
-             JI += 2
-           }
- ... (45 more removed lines; see GitHub link above)
+       function gO(OO, DO) {
+         if (void 0 !== OO)
+           for (let MO = 0; MO < OO.length; MO++) {
+             const TO = DO(OO[MO], MO);
+             if (TO) return TO
+           }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L120-L121` → after: `L2279-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2279-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2279-L2285) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L120-L121)

```diff
-       append(II) {
-         return this.replace(this.length, this.length, II)
+ 
+       function zO(OO, DO) {
+         if (void 0 !== OO)
+           for (let MO = OO.length - 1; MO >= 0; MO--) {
+             const TO = DO(OO[MO], MO);
+             if (TO) return TO
+           }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L123-L127` → after: `L2287-L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2287-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2287-L2293) · [Before (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L123-L127)

```diff
-       slice(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
-         [II, JI] = cI(this, II, JI);
-         let iI = [];
-         return this.decompose(II, JI, iI, 0), XI.from(iI, JI - II)
+ 
+       function EO(OO, DO) {
+         if (void 0 !== OO)
+           for (let MO = 0; MO < OO.length; MO++) {
+             const TO = DO(OO[MO], MO);
+             if (void 0 !== TO) return TO
+           }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L129-L138` → after: `L2295-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2295-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2295-L2299) · [Before (L129-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L129-L138)

```diff
-       eq(II) {
-         if (II == this) return !0;
-         if (II.length != this.length || II.lines != this.lines) return !1;
-         let JI = this.scanIdentical(II, 1),
-           iI = this.length - this.scanIdentical(II, -1),
-           pI = new hI(this),
-           rI = new hI(II);
-         for (let mI = JI, EI = JI;;) {
-           if (pI.next(mI), rI.next(mI), mI = 0, pI.lineBreak != rI.lineBreak || pI.done != rI.done || pI.value != rI.value) return !1;
-           if (EI += pI.value.length, pI.done || EI >= iI) return !0
+ 
+       function PO(OO, DO) {
+         for (const MO of OO) {
+           const OO = DO(MO);
+           if (void 0 !== OO) return OO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L141-L154` → after: `L2302-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2302-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2302-L2307) · [Before (L141-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L141-L154)

```diff
-       iter() {
-         return new hI(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
-       }
-       iterRange(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
-         return new ZI(this, II, JI)
-       }
-       iterLines(II, JI) {
-         let iI;
-         if (null == II) iI = this.iter();
-         else {
-           null == JI && (JI = this.lines + 1);
-           let pI = this.line(II).from;
-           iI = this.iterRange(pI, Math.max(pI, JI == this.lines + 1 ? this.length : JI <= 1 ? 0 : this.line(JI - 1).to))
+ 
+       function xO(OO, DO, MO) {
+         let TO = MO;
+         if (OO) {
+           let MO = 0;
+           for (const SO of OO) TO = DO(TO, SO, MO), MO++
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L156-L159` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2309) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L156-L159)

```diff
-         return new KI(iI)
-       }
-       toString() {
-         return this.sliceString(0)
+         return TO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L161-L163` → after: `L2311-L2316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2311-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2311-L2316) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L161-L163)

```diff
-       toJSON() {
-         let II = [];
-         return this.flatten(II), II
+ 
+       function XO(OO, DO, MO) {
+         const TO = [];
+         XT.assertEqual(OO.length, DO.length);
+         for (let SO = 0; SO < OO.length; SO++) TO.push(MO(OO[SO], DO[SO], SO));
+         return TO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L165-L168` → after: `L2318-L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2318-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2318-L2323) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L165-L168)

```diff
-       constructor() {}
-       static of (II) {
-         if (0 == II.length) throw new RangeError("A document must have at least one line");
-         return 1 != II.length || II[0] ? II.length <= 32 ? new LI(II) : XI.from(LI.split(II, [])) : DI.empty
+ 
+       function pO(OO, DO) {
+         if (OO.length <= 1) return OO;
+         const MO = [];
+         for (let TO = 0, SO = OO.length; TO < SO; TO++) 0 !== TO && MO.push(DO), MO.push(OO[TO]);
+         return MO
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L170-L178` → after: `L2325-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2325-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2325-L2330) · [Before (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L170-L178)

```diff
-     }
-     class LI extends DI {
-       constructor(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(II) {
-           let JI = -1;
-           for (let iI of II) JI += iI.length + 1;
-           return JI
-         }(II);
-         super(), this.text = II, this.length = JI
+ 
+       function wO(OO, DO) {
+         if (void 0 !== OO)
+           for (let MO = 0; MO < OO.length; MO++)
+             if (!DO(OO[MO], MO)) return !1;
+         return !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L180-L181` → after: `L2332-L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2332-L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2332-L2338) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L180-L181)

```diff
-       get lines() {
-         return this.text.length
+ 
+       function CO(OO, DO, MO) {
+         if (void 0 !== OO)
+           for (let TO = MO ?? 0; TO < OO.length; TO++) {
+             const MO = OO[TO];
+             if (DO(MO, TO)) return MO
+           }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L183-L184` → after: `L2340-L2346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2340-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2340-L2346) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L183-L184)

```diff
-       get children() {
-         return null
+ 
+       function ZO(OO, DO, MO) {
+         if (void 0 !== OO)
+           for (let TO = MO ?? OO.length - 1; TO >= 0; TO--) {
+             const MO = OO[TO];
+             if (DO(MO, TO)) return MO
+           }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L186-L192` → after: `L2348-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2348-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2348-L2353) · [Before (L186-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L186-L192)

```diff
-       lineInner(II, JI, iI, pI) {
-         for (let rI = 0;; rI++) {
-           let mI = this.text[rI],
-             EI = pI + mI.length;
-           if ((JI ? iI : EI) >= II) return new yI(pI, EI, iI, mI);
-           pI = EI + 1, iI++
-         }
+ 
+       function KO(OO, DO, MO) {
+         if (void 0 === OO) return -1;
+         for (let TO = MO ?? 0; TO < OO.length; TO++)
+           if (DO(OO[TO], TO)) return TO;
+         return -1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L194-L223` → after: `L2355-L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2355-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2355-L2360) · [Before (L194-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L194-L223)

```diff
-       decompose(II, JI, iI, pI) {
-         let rI = II <= 0 && JI >= this.length ? this : new LI(qI(this.text, II, JI), Math.min(JI, this.length) - Math.max(0, II));
-         if (1 & pI) {
-           let II = iI.pop(),
-             JI = HI(rI.text, II.text.slice(), 0, rI.length);
-           if (JI.length <= 32) iI.push(new LI(JI, II.length + rI.length));
-           else {
-             let II = JI.length >> 1;
-             iI.push(new LI(JI.slice(0, II)), new LI(JI.slice(II)))
-           }
-         } else iI.push(rI)
-       }
-       replace(II, JI, iI) {
-         if (!(iI instanceof LI)) return super.replace(II, JI, iI);
-         [II, JI] = cI(this, II, JI);
-         let pI = HI(this.text, HI(iI.text, qI(this.text, 0, II)), JI),
- ... (14 more removed lines; see GitHub link above)
+ 
+       function UO(OO, DO, MO) {
+         if (void 0 === OO) return -1;
+         for (let TO = MO ?? OO.length - 1; TO >= 0; TO--)
+           if (DO(OO[TO], TO)) return TO;
+         return -1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L225-L226` → after: `L2362-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2362-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2362-L2368) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L225-L226)

```diff
-       flatten(II) {
-         for (let JI of this.text) II.push(JI)
+ 
+       function sO(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CM;
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++)
+             if (MO(OO[TO], DO)) return !0;
+         return !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L228-L229` → after: `L2370-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2370-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2370-L2374) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L228-L229)

```diff
-       scanIdentical() {
-         return 0
+ 
+       function AO(OO, DO, MO) {
+         for (let TO = MO ?? 0; TO < OO.length; TO++)
+           if (sO(DO, OO.charCodeAt(TO))) return TO;
+         return -1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L231-L258` → after: `L2376-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2376-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2376-L2381) · [Before (L231-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L231-L258)

```diff
-       static split(II, JI) {
-         let iI = [],
-           pI = -1;
-         for (let rI of II) iI.push(rI), pI += rI.length + 1, 32 == iI.length && (JI.push(new LI(iI, pI)), iI = [], pI = -1);
-         return pI > -1 && JI.push(new LI(iI, pI)), JI
-       }
-     }
-     class XI extends DI {
-       constructor(II, JI) {
-         super(), this.children = II, this.length = JI, this.lines = 0;
-         for (let iI of II) this.lines += iI.lines
-       }
-       lineInner(II, JI, iI, pI) {
-         for (let rI = 0;; rI++) {
-           let mI = this.children[rI],
-             EI = pI + mI.length,
- ... (12 more removed lines; see GitHub link above)
+ 
+       function RO(OO, DO) {
+         let MO = 0;
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             DO(OO[TO], TO) && MO++
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L260-L261` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2383) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L260-L261)

```diff
-           mI = gI + 1
-         }
+         return MO
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L263-L275` → after: `L2385-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2385-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2385-L2395) · [Before (L263-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L263-L275)

```diff
-       replace(II, JI, iI) {
-         if ([II, JI] = cI(this, II, JI), iI.lines < this.lines)
-           for (let pI = 0, rI = 0; pI < this.children.length; pI++) {
-             let mI = this.children[pI],
-               EI = rI + mI.length;
-             if (II >= rI && JI <= EI) {
-               let gI = mI.replace(II - rI, JI - rI, iI),
-                 wI = this.lines - mI.lines + gI.lines;
-               if (gI.lines < wI >> 4 && gI.lines > wI >> 6) {
-                 let rI = this.children.slice();
-                 return rI[pI] = gI, new XI(rI, this.length - (JI - II) + iI.length)
-               }
-               return super.replace(rI, EI, gI)
+ 
+       function jO(OO, DO) {
+         if (void 0 !== OO) {
+           const MO = OO.length;
+           let TO = 0;
+           for (; TO < MO && DO(OO[TO]);) TO++;
+           if (TO < MO) {
+             const SO = OO.slice(0, TO);
+             for (TO++; TO < MO;) {
+               const MO = OO[TO];
+               DO(MO) && SO.push(MO), TO++
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L277` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2397) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L277)

```diff
-             rI = EI + 1
+             return SO
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L293-L306` → after: `L2402-L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2402-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2402-L2406) · [Before (L293-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L293-L306)

```diff
-       flatten(II) {
-         for (let JI of this.children) JI.flatten(II)
-       }
-       scanIdentical(II, JI) {
-         if (!(II instanceof XI)) return 0;
-         let iI = 0,
-           [pI, rI, mI, EI] = JI > 0 ? [0, 0, this.children.length, II.children.length] : [this.children.length - 1, II.children.length - 1, -1, -1];
-         for (;; pI += JI, rI += JI) {
-           if (pI == mI || rI == EI) return iI;
-           let gI = this.children[pI],
-             wI = II.children[rI];
-           if (gI != wI) return iI + gI.scanIdentical(wI, JI);
-           iI += gI.length + 1
-         }
+ 
+       function eO(OO, DO) {
+         let MO = 0;
+         for (let TO = 0; TO < OO.length; TO++) DO(OO[TO], TO, OO) && (OO[MO] = OO[TO], MO++);
+         OO.length = MO
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L325-L330` → after: `L2409-L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2409-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2409-L2411) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L325-L330)

```diff
-         function uI(II) {
-           let JI;
-           if (II.lines > rI && II instanceof XI)
-             for (let iI of II.children) uI(iI);
-           else II.lines > mI && (gI > mI || !gI) ? (xI(), EI.push(II)) : II instanceof LI && gI && (JI = MI[MI.length - 1]) instanceof LI && II.lines + JI.lines <= 32 ? (gI += II.lines, wI += II.length + 1, MI[MI.length - 1] = new LI(JI.text.concat(II.text), JI.length + 1 + II.le … [truncated]
-         }
+       function yO(OO) {
+         OO.length = 0
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L332-L333` → after: `L2413-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2413-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2413-L2417) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L332-L333)

```diff
-         function xI() {
-           0 != gI && (EI.push(1 == MI.length ? MI[0] : XI.from(MI, wI)), wI = -1, gI = MI.length = 0)
+       function iO(OO, DO) {
+         let MO;
+         if (void 0 !== OO) {
+           MO = [];
+           for (let TO = 0; TO < OO.length; TO++) MO.push(DO(OO[TO], TO))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L335-L336` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2419) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L335-L336)

```diff
-         for (let kI of II) uI(kI);
-         return xI(), 1 == EI.length ? EI[0] : new XI(EI, JI)
+         return MO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L340-L346` → after: `L2422-L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2422-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2422-L2423) · [Before (L340-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L340-L346)

```diff
-     function HI(II, JI) {
-       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let rI = 0, mI = 0, EI = !0; mI < II.length && rI <= pI; mI++) {
-         let gI = II[mI],
-           wI = rI + gI.length;
-         wI >= iI && (wI > pI && (gI = gI.slice(0, pI - rI)), rI < iI && (gI = gI.slice(iI - rI)), EI ? (JI[JI.length - 1] += gI, EI = !1) : JI.push(gI)), rI = wI + 1
+       function* YO(OO, DO) {
+         for (const MO of OO) yield DO(MO)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L351-L379` → after: `L2426-L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2426-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2426-L2435) · [Before (L351-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L351-L379)

```diff
-     function qI(II, JI, iI) {
-       return HI(II, [""], JI, iI)
-     }
-     DI.empty = new LI([""], 0);
-     class hI {
-       constructor(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = JI, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [II], this.offsets = [JI > 0 ? 1 : (II instanceof LI ? II.text.length : II.children.length) << 1]
-       }
-       nextInner(II, JI) {
-         for (this.done = this.lineBreak = !1;;) {
-           let iI = this.nodes.length - 1,
-             pI = this.nodes[iI],
-             rI = this.offsets[iI],
-             mI = rI >> 1,
-             EI = pI instanceof LI ? pI.text.length : pI.children.length;
- ... (13 more removed lines; see GitHub link above)
+       function WO(OO, DO) {
+         if (void 0 !== OO)
+           for (let MO = 0; MO < OO.length; MO++) {
+             const TO = OO[MO],
+               SO = DO(TO, MO);
+             if (TO !== SO) {
+               const TO = OO.slice(0, MO);
+               for (TO.push(SO), MO++; MO < OO.length; MO++) TO.push(DO(OO[MO], MO));
+               return TO
+             }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L479-L483` → after: `L2439-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2439-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2439-L2444) · [Before (L479-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L479-L483)

```diff
-       get newLength() {
-         let II = 0;
-         for (let JI = 0; JI < this.sections.length; JI += 2) {
-           let iI = this.sections[JI + 1];
-           II += iI < 0 ? this.sections[JI] : iI
+ 
+       function fO(OO) {
+         const DO = [];
+         for (let MO = 0; MO < OO.length; MO++) {
+           const TO = OO[MO];
+           TO && (MM(TO) ? QD(DO, TO) : DO.push(TO))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L487-L514` → after: `L2448-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2448-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2448-L2456) · [Before (L487-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L487-L514)

```diff
-       get empty() {
-         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
-       }
-       iterGaps(II) {
-         for (let JI = 0, iI = 0, pI = 0; JI < this.sections.length;) {
-           let rI = this.sections[JI++],
-             mI = this.sections[JI++];
-           mI < 0 ? (II(iI, pI, rI), pI += rI) : pI += mI, iI += rI
-         }
-       }
-       iterChangedRanges(II) {
-         oI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
-       }
-       get invertedDesc() {
-         let II = [];
-         for (let JI = 0; JI < this.sections.length;) {
- ... (12 more removed lines; see GitHub link above)
+ 
+       function NO(OO, DO) {
+         let MO;
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             const SO = DO(OO[TO], TO);
+             SO && (MO = MM(SO) ? QD(MO, SO) : uD(MO, SO))
+           }
+         return MO ?? aO
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L516-L531` → after: `L2458-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2458-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2458-L2464) · [Before (L516-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L516-L531)

```diff
-       mapPos(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
-           iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VI.Simple,
-           pI = 0,
-           rI = 0;
-         for (let mI = 0; mI < this.sections.length;) {
-           let EI = this.sections[mI++],
-             gI = this.sections[mI++],
-             wI = pI + EI;
-           if (gI < 0) {
-             if (wI > II) return rI + (II - pI);
-             rI += EI
-           } else {
-             if (iI != VI.Simple && wI >= II && (iI == VI.TrackDel && pI < II && wI > II || iI == VI.TrackBefore && pI < II || iI == VI.TrackAfter && wI > II)) return null;
-             if (wI > II || wI == II && JI < 0 && !EI) return II == pI || JI < 0 ? rI : rI + gI;
-             rI += gI
+ 
+       function lO(OO, DO) {
+         const MO = [];
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             const SO = DO(OO[TO], TO);
+             SO && (MM(SO) ? QD(MO, SO) : MO.push(SO))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L538-L543` → after: `L2468-L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2468-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2468-L2472) · [Before (L538-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L538-L543)

```diff
-       touchesRange(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
-         for (let iI = 0, pI = 0; iI < this.sections.length && pI <= JI;) {
-           let rI = pI + this.sections[iI++];
-           if (this.sections[iI++] >= 0 && pI <= JI && rI >= II) return !(pI < II && rI > JI) || "cover";
-           pI = rI
+ 
+       function* dO(OO, DO) {
+         for (const MO of OO) {
+           const OO = DO(MO);
+           OO && (yield* OO)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L547-L552` → after: `L2475-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2475-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2475-L2492) · [Before (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L547-L552)

```diff
-       toString() {
-         let II = "";
-         for (let JI = 0; JI < this.sections.length;) {
-           let iI = this.sections[JI++],
-             pI = this.sections[JI++];
-           II += (II ? " " : "") + iI + (pI >= 0 ? ":" + pI : "")
+ 
+       function qO(OO, DO) {
+         let MO;
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             const SO = OO[TO],
+               HO = DO(SO, TO);
+             (MO || SO !== HO || MM(HO)) && (MO || (MO = OO.slice(0, TO)), MM(HO) ? QD(MO, HO) : MO.push(HO))
+           }
+         return MO ?? OO
+       }
+ 
+       function hO(OO, DO) {
+         const MO = [];
+         for (let TO = 0; TO < OO.length; TO++) {
+           const SO = DO(OO[TO], TO);
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L556-L561` → after: `L2496-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2496-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2496-L2504) · [Before (L556-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L556-L561)

```diff
-       toJSON() {
-         return this.sections
-       }
-       static fromJSON(II) {
-         if (!Array.isArray(II) || II.length % 2 || II.some((II => "number" != typeof II))) throw new RangeError("Invalid JSON representation of ChangeDesc");
-         return new bI(II)
+ 
+       function rO(OO, DO) {
+         const MO = [];
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             const SO = DO(OO[TO], TO);
+             void 0 !== SO && MO.push(SO)
+           }
+         return MO
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L563-L564` → after: `L2506-L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2506-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2506-L2511) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L563-L564)

```diff
-       static create(II) {
-         return new bI(II)
+ 
+       function* cO(OO, DO) {
+         for (const MO of OO) {
+           const OO = DO(MO);
+           void 0 !== OO && (yield OO)
+         }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L566-L569` → after: `L2513-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2513-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2513-L2517) · [Before (L566-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L566-L569)

```diff
-     }
-     class WI extends bI {
-       constructor(II, JI) {
-         super(II), this.inserted = JI
+ 
+       function JO(OO, DO, MO) {
+         if (OO.has(DO)) return OO.get(DO);
+         const TO = MO();
+         return OO.set(DO, TO), TO
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L571-L573` → after: `L2519-L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2519-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2519-L2521) · [Before (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L571-L573)

```diff
-       apply(II) {
-         if (this.length != II.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return oI(this, ((JI, iI, pI, rI, mI) => II = II.replace(pI, pI + (iI - JI), mI)), !1), II
+ 
+       function BO(OO, DO) {
+         return !OO.has(DO) && (OO.add(DO), !0)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L575-L576` → after: `L2523-L2525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2523-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2523-L2525) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L575-L576)

```diff
-       mapDesc(II) {
-         return fI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
+ 
+       function* mO(OO) {
+         yield OO
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L578-L579` → after: `L2527-L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2527-L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2527-L2530) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L578-L579)

```diff
-       invert(II) {
-         let JI = this.sections.slice(),
+ 
+       function FO(OO, DO, MO) {
+         let TO;
+         if (void 0 !== OO) {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L581-L588` → after: `L2532-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2532-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2532-L2545) · [Before (L581-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L581-L588)

```diff
-         for (let pI = 0, rI = 0; pI < JI.length; pI += 2) {
-           let mI = JI[pI],
-             EI = JI[pI + 1];
-           if (EI >= 0) {
-             JI[pI] = EI, JI[pI + 1] = mI;
-             let gI = pI >> 1;
-             for (; iI.length < gI;) iI.push(DI.empty);
-             iI.push(mI ? II.slice(rI, rI + mI) : DI.empty)
+           const SO = OO.length;
+           let HO, IO, uO = 0,
+             kO = 0;
+           for (; uO < SO;) {
+             for (; kO < SO;) {
+               if (IO = DO(OO[kO], kO), 0 === kO) HO = IO;
+               else if (IO !== HO) break;
+               kO++
+             }
+             if (uO < kO) {
+               const DO = MO(OO.slice(uO, kO), HO, uO, kO);
+               DO && TO.push(DO), uO = kO
+             }
+             HO = IO, kO++
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L592-L595` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2548) · [Before (L592-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L592-L595)

```diff
-         return new WI(JI, iI)
-       }
-       compose(II) {
-         return this.empty ? II : II.empty ? this : sI(this, II, !0)
+         return TO
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L597-L599` → after: `L2550-L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2550-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2550-L2557) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L597-L599)

```diff
-       map(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return II.empty ? this : fI(this, II, JI, !0)
+ 
+       function tO(OO, DO) {
+         if (void 0 === OO) return;
+         const MO = new Map;
+         return OO.forEach(((OO, TO) => {
+           const [SO, HO] = DO(TO, OO);
+           MO.set(SO, HO)
+         })), MO
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L601-L602` → after: `L2559-L2566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2559-L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2559-L2566) · [Before (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L601-L602)

```diff
-       iterChanges(II) {
-         oI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+ 
+       function oO(OO, DO) {
+         if (void 0 !== OO) {
+           if (void 0 === DO) return OO.length > 0;
+           for (let MO = 0; MO < OO.length; MO++)
+             if (DO(OO[MO])) return !0
+         }
+         return !1
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L604-L605` → after: `L2568-L2572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2568-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2568-L2572) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L604-L605)

```diff
-       get desc() {
-         return bI.create(this.sections)
+ 
+       function vO(OO, DO, MO) {
+         let TO;
+         for (let SO = 0; SO < OO.length; SO++) DO(OO[SO]) ? TO = void 0 === TO ? SO : TO : void 0 !== TO && (MO(TO, SO), TO = void 0);
+         void 0 !== TO && MO(TO, OO.length)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L607-L631` → after: `L2574-L2576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2574-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2574-L2576) · [Before (L607-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L607-L631)

```diff
-       filter(II) {
-         let JI = [],
-           iI = [],
-           pI = [],
-           rI = new tI(this);
-         II: for (let mI = 0, EI = 0;;) {
-           let gI = mI == II.length ? 1e9 : II[mI++];
-           for (; EI < gI || EI == gI && 0 == rI.len;) {
-             if (rI.done) break II;
-             let II = Math.min(rI.len, gI - EI);
-             GI(pI, II, -1);
-             let mI = -1 == rI.ins ? -1 : 0 == rI.off ? rI.ins : 0;
-             GI(JI, II, mI), mI > 0 && jI(iI, JI, rI.text), rI.forward(II), EI += II
-           }
-           let wI = II[mI++];
-           for (; EI < wI;) {
- ... (9 more removed lines; see GitHub link above)
+ 
+       function VO(OO, DO) {
+         return void 0 === DO || 0 === DO.length ? OO : void 0 === OO || 0 === OO.length ? DO : [...OO, ...DO]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L633-L639` → after: `L2578-L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2578-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2578-L2579) · [Before (L633-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L633-L639)

```diff
-       toJSON() {
-         let II = [];
-         for (let JI = 0; JI < this.sections.length; JI += 2) {
-           let iI = this.sections[JI],
-             pI = this.sections[JI + 1];
-           pI < 0 ? II.push(iI) : 0 == pI ? II.push([iI]) : II.push([iI].concat(this.inserted[JI >> 1].toJSON()))
-         }
+ 
+       function bO(OO, DO) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L648-L652` → after: `L2583-L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2583-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2583-L2597) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L648-L652)

```diff
-         function gI() {
-           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !pI.length) return;
-           mI < JI && GI(pI, JI - mI, -1);
-           let II = new WI(pI, rI);
-           EI = EI ? EI.compose(II.map(EI)) : II, pI = [], rI = [], mI = 0
+       function GO(OO) {
+         return OO.map(bO)
+       }
+ 
+       function nO(OO, DO, MO) {
+         const TO = GO(OO);
+         ! function(OO, DO, MO) {
+           DO.sort(((DO, TO) => MO(OO[DO], OO[TO]) || sM(DO, TO)))
+         }(OO, TO, MO);
+         let SO = OO[TO[0]];
+         const HO = [TO[0]];
+         for (let IO = 1; IO < TO.length; IO++) {
+           const MO = TO[IO],
+             uO = OO[MO];
+           DO(SO, uO) || (HO.push(MO), SO = uO)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L654-L672` → after: `L2599-L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2599-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2599-L2607) · [Before (L654-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L654-L672)

```diff
-         return function II(wI) {
-           if (Array.isArray(wI))
-             for (let JI of wI) II(JI);
-           else if (wI instanceof WI) {
-             if (wI.length != JI) throw new RangeError(`Mismatched change set length (got ${wI.length}, expected ${JI})`);
-             gI(), EI = EI ? EI.compose(wI.map(EI)) : wI
-           } else {
-             let {
-               from: II,
-               to: EI = II,
-               insert: MI
-             } = wI;
-             if (II > EI || II < 0 || EI > JI) throw new RangeError(`Invalid change range ${II} to ${EI} (in doc of length ${JI})`);
-             let uI = MI ? "string" == typeof MI ? DI.of(MI.split(iI || AI)) : MI : DI.empty,
-               xI = uI.length;
-             if (II == EI && 0 == xI) return;
- ... (3 more removed lines; see GitHub link above)
+         return HO.sort(), HO.map((DO => OO[DO]))
+       }
+ 
+       function OD(OO, DO, MO) {
+         return 0 === OO.length ? [] : 1 === OO.length ? OO.slice() : MO ? nO(OO, DO, MO) : function(OO, DO) {
+           const MO = [];
+           for (let TO = 0; TO < OO.length; TO++) LD(MO, OO[TO], DO);
+           return MO
+         }(OO, DO)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L674-L675` → after: `L2609-L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2609-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2609-L2611) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L674-L675)

```diff
-       static empty(II) {
-         return new WI(II ? [II, -1] : [], [])
+ 
+       function DD() {
+         return []
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L677-L690` → after: `L2613-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2613-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2613-L2621) · [Before (L677-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L677-L690)

```diff
-       static fromJSON(II) {
-         if (!Array.isArray(II)) throw new RangeError("Invalid JSON representation of ChangeSet");
-         let JI = [],
-           iI = [];
-         for (let pI = 0; pI < II.length; pI++) {
-           let rI = II[pI];
-           if ("number" == typeof rI) JI.push(rI, -1);
-           else {
-             if (!Array.isArray(rI) || "number" != typeof rI[0] || rI.some(((II, JI) => JI && "string" != typeof II))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == rI.length) JI.push(rI[0], 0);
-             else {
-               for (; iI.length < pI;) iI.push(DI.empty);
-               iI[pI] = DI.of(rI.slice(1)), JI.push(rI[0], iI[pI].length)
-             }
+ 
+       function MD(OO, DO, MO, TO, SO) {
+         if (0 === OO.length) return OO.push(DO), !0;
+         const HO = jD(OO, DO, gM, MO);
+         if (HO < 0) {
+           if (TO && !SO) {
+             const MO = ~HO;
+             if (MO > 0 && TO(DO, OO[MO - 1])) return !1;
+             if (MO < OO.length && TO(DO, OO[MO])) return OO.splice(MO, 1, DO), !0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L693` → after: `L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2625) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L693)

```diff
-         return new WI(JI, iI)
+         return !!SO && (OO.splice(HO, 0, DO), !0)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L695-L696` → after: `L2627-L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2627-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2627-L2645) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L695-L696)

```diff
-       static createSet(II, JI) {
-         return new WI(II, JI)
+ 
+       function TD(OO, DO, MO) {
+         return function(OO, DO) {
+           if (0 === OO.length) return aO;
+           let MO = OO[0];
+           const TO = [MO];
+           for (let SO = 1; SO < OO.length; SO++) {
+             const HO = OO[SO];
+             switch (DO(HO, MO)) {
+               case !0:
+               case 0:
+                 continue;
+               case -1:
+                 return XT.fail("Array is unsorted.")
+             }
+             TO.push(MO = HO)
+ ... (3 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L700-L705` → after: `L2648-L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2648-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2648-L2655) · [Before (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L700-L705)

```diff
-     function GI(II, JI, iI) {
-       let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == JI && iI <= 0) return;
-       let rI = II.length - 2;
-       rI >= 0 && iI <= 0 && iI == II[rI + 1] ? II[rI] += JI : rI >= 0 && 0 == JI && 0 == II[rI] ? II[rI + 1] += iI : pI ? (II[rI] += JI, II[rI + 1] += iI) : II.push(JI, iI)
-     }
+       function SD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CM;
+         if (void 0 === OO || void 0 === DO) return OO === DO;
+         if (OO.length !== DO.length) return !1;
+         for (let TO = 0; TO < OO.length; TO++)
+           if (!MO(OO[TO], DO[TO], TO)) return !1;
+         return !0
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L707-L713` → after: `L2657-L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2657-L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2657-L2664) · [Before (L707-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L707-L713)

```diff
-     function jI(II, JI, iI) {
-       if (0 == iI.length) return;
-       let pI = JI.length - 2 >> 1;
-       if (pI < II.length) II[II.length - 1] = II[II.length - 1].append(iI);
-       else {
-         for (; II.length < pI;) II.push(DI.empty);
-         II.push(iI)
+       function HD(OO) {
+         let DO;
+         if (void 0 !== OO)
+           for (let MO = 0; MO < OO.length; MO++) {
+             const TO = OO[MO];
+             (DO ?? !TO) && (DO ?? (DO = OO.slice(0, MO)), TO && DO.push(TO))
+           }
+         return DO ?? OO
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L717-L770` → after: `L2667-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2667-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2667-L2679) · [Before (L717-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L717-L770)

```diff
-     function oI(II, JI, iI) {
-       let pI = II.inserted;
-       for (let rI = 0, mI = 0, EI = 0; EI < II.sections.length;) {
-         let gI = II.sections[EI++],
-           wI = II.sections[EI++];
-         if (wI < 0) rI += gI, mI += gI;
-         else {
-           let MI = rI,
-             uI = mI,
-             xI = DI.empty;
-           for (; MI += gI, uI += wI, wI && pI && (xI = xI.append(pI[EI - 2 >> 1])), !(iI || EI == II.sections.length || II.sections[EI + 1] < 0);) gI = II.sections[EI++], wI = II.sections[EI++];
-           JI(rI, MI, mI, uI, xI), rI = MI, mI = uI
-         }
-       }
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+       function ID(OO, DO, MO) {
+         if (!DO || !OO || 0 === DO.length || 0 === OO.length) return DO;
+         const TO = [];
+         OO: for (let SO = 0, HO = 0; HO < DO.length; HO++) {
+           HO > 0 && XT.assertGreaterThanOrEqual(MO(DO[HO], DO[HO - 1]), 0);
+           DO: for (const IO = SO; SO < OO.length; SO++) switch (SO > IO && XT.assertGreaterThanOrEqual(MO(OO[SO], OO[SO - 1]), 0), MO(DO[HO], OO[SO])) {
+             case -1:
+               TO.push(DO[HO]);
+               continue OO;
+             case 0:
+               continue OO;
+             case 1:
+               continue DO
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L776-L797` → after: `L2685-L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2685-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2685-L2686) · [Before (L776-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L776-L797)

```diff
-     function sI(II, JI) {
-       let iI = [],
-         pI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         rI = new tI(II),
-         mI = new tI(JI),
-         EI = 0;
-       for (let gI = !1;;) {
-         if (++EI > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (rI.done && mI.done) return pI ? WI.createSet(iI, pI) : bI.create(iI);
-         if (0 == rI.ins) GI(iI, rI.len, 0, gI), rI.next();
-         else if (0 != mI.len || mI.done) {
-           if (rI.done || mI.done) throw new Error("Mismatched change set lengths");
-           {
-             let II = Math.min(rI.len2, mI.len),
-               JI = iI.length;
-             if (-1 == rI.ins) {
- ... (6 more removed lines; see GitHub link above)
+       function uD(OO, DO) {
+         return void 0 === DO ? OO : void 0 === OO ? [DO] : (OO.push(DO), OO)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L799-L802` → after: `L2688-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2688-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2688-L2690) · [Before (L799-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L799-L802)

```diff
-     }
-     class tI {
-       constructor(II) {
-         this.set = II, this.i = 0, this.next()
+ 
+       function kD(OO, DO) {
+         return void 0 === OO ? DO : void 0 === DO ? OO : MM(OO) ? MM(DO) ? VO(OO, DO) : uD(OO, DO) : MM(DO) ? uD(DO, OO) : [OO, DO]
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L804-L808` → after: `L2692-L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2692-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2692-L2694) · [Before (L804-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L804-L808)

```diff
-       next() {
-         let {
-           sections: II
-         } = this.set;
-         this.i < II.length ? (this.len = II[this.i++], this.ins = II[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
+ 
+       function aD(OO, DO) {
+         return DO < 0 ? OO.length + DO : DO
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L810-L811` → after: `L2696-L2702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2696-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2696-L2702) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L810-L811)

```diff
-       get done() {
-         return -2 == this.ins
+ 
+       function QD(OO, DO, MO, TO) {
+         if (void 0 === DO || 0 === DO.length) return OO;
+         if (void 0 === OO) return DO.slice(MO, TO);
+         MO = void 0 === MO ? 0 : aD(DO, MO), TO = void 0 === TO ? DO.length : aD(DO, TO);
+         for (let SO = MO; SO < TO && SO < DO.length; SO++) void 0 !== DO[SO] && OO.push(DO[SO]);
+         return OO
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L813-L814` → after: `L2704-L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2704-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2704-L2706) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L813-L814)

```diff
-       get len2() {
-         return this.ins < 0 ? this.len : this.ins
+ 
+       function LD(OO, DO, MO) {
+         return !sO(OO, DO, MO) && (OO.push(DO), !0)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L816-L820` → after: `L2708-L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2708-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2708-L2710) · [Before (L816-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L816-L820)

```diff
-       get text() {
-         let {
-           inserted: II
-         } = this.set, JI = this.i - 2 >> 1;
-         return JI >= II.length ? DI.empty : II[JI]
+ 
+       function gD(OO, DO, MO) {
+         return void 0 !== OO ? (LD(OO, DO, MO), OO) : [DO]
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L822-L826` → after: `L2712-L2714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2712-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2712-L2714) · [Before (L822-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L822-L826)

```diff
-       textBit(II) {
-         let {
-           inserted: JI
-         } = this.set, iI = this.i - 2 >> 1;
-         return iI >= JI.length && !II ? DI.empty : JI[iI].slice(this.off, null == II ? void 0 : this.off + II)
+ 
+       function zD(OO, DO) {
+         return 0 === OO.length ? aO : OO.slice().sort(DO)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L828-L829` → after: `L2716-L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2716-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2716-L2718) · [Before (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L828-L829)

```diff
-       forward(II) {
-         II == this.len ? this.next() : (this.len -= II, this.off += II)
+ 
+       function* ED(OO) {
+         for (let DO = OO.length - 1; DO >= 0; DO--) yield OO[DO]
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L831-L832` → after: `L2720-L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2720-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2720-L2726) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L831-L832)

```diff
-       forward2(II) {
-         -1 == this.ins ? this.forward(II) : II == this.ins ? this.next() : (this.ins -= II, this.off += II)
+ 
+       function PD(OO, DO, MO, TO) {
+         for (; MO < TO;) {
+           if (OO[MO] !== DO[MO]) return !1;
+           MO++
+         }
+         return !0
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L834-L837` → after: `L2728-L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2728-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2728-L2733) · [Before (L834-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L834-L837)

```diff
-     }
-     class SI {
-       constructor(II, JI, iI) {
-         this.from = II, this.to = JI, this.flags = iI
+       var xD = Array.prototype.at ? (OO, DO) => null == OO ? void 0 : OO.at(DO) : (OO, DO) => {
+         if (void 0 !== OO && (DO = aD(OO, DO)) < OO.length) return OO[DO]
+       };
+ 
+       function XD(OO) {
+         return void 0 === OO || 0 === OO.length ? void 0 : OO[0]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L839-L840` → after: `L2735-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2735-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2735-L2738) · [Before (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L839-L840)

```diff
-       get anchor() {
-         return 32 & this.flags ? this.to : this.from
+ 
+       function pD(OO) {
+         if (void 0 !== OO)
+           for (const DO of OO) return DO
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L842-L843` → after: `L2740-L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2740-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2740-L2742) · [Before (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L842-L843)

```diff
-       get head() {
-         return 32 & this.flags ? this.from : this.to
+ 
+       function wD(OO) {
+         return XT.assert(0 !== OO.length), OO[0]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L845-L846` → after: `L2744-L2747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2744-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2744-L2747) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L845-L846)

```diff
-       get empty() {
-         return this.from == this.to
+ 
+       function CD(OO) {
+         for (const DO of OO) return DO;
+         XT.fail("iterator is empty")
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L848-L849` → after: `L2749-L2751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2749-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2749-L2751) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L848-L849)

```diff
-       get assoc() {
-         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
+ 
+       function ZD(OO) {
+         return void 0 === OO || 0 === OO.length ? void 0 : OO[OO.length - 1]
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L851-L853` → after: `L2753-L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2753-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2753-L2755) · [Before (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L851-L853)

```diff
-       get bidiLevel() {
-         let II = 7 & this.flags;
-         return 7 == II ? null : II
+ 
+       function KD(OO) {
+         return XT.assert(0 !== OO.length), OO[OO.length - 1]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L855-L857` → after: `L2757-L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2757-L2759) · [Before (L855-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L855-L857)

```diff
-       get goalColumn() {
-         let II = this.flags >> 6;
-         return 16777215 == II ? void 0 : II
+ 
+       function UD(OO) {
+         return void 0 !== OO && 1 === OO.length ? OO[0] : void 0
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L859-L861` → after: `L2761-L2763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2761-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2761-L2763) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L859-L861)

```diff
-       map(II) {
-         let JI, iI, pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return this.empty ? JI = iI = II.mapPos(this.from, pI) : (JI = II.mapPos(this.from, 1), iI = II.mapPos(this.to, -1)), JI == this.from && iI == this.to ? this : new SI(JI, iI, this.flags)
+ 
+       function sD(OO) {
+         return XT.checkDefined(UD(OO))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L863-L868` → after: `L2765-L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2765-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2765-L2767) · [Before (L863-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L863-L868)

```diff
-       extend(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
-           iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (II <= this.anchor && JI >= this.anchor) return TI.range(II, JI, void 0, void 0, iI);
-         let pI = Math.abs(II - this.anchor) > Math.abs(JI - this.anchor) ? II : JI;
-         return TI.range(this.anchor, pI, void 0, void 0, iI)
+ 
+       function AD(OO) {
+         return void 0 !== OO && 1 === OO.length ? OO[0] : OO
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L870-L872` → after: `L2769-L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2769-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2769-L2772) · [Before (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L870-L872)

```diff
-       eq(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.anchor == II.anchor && this.head == II.head && this.goalColumn == II.goalColumn && (!JI || !this.empty || this.assoc == II.assoc)
+ 
+       function RD(OO, DO, MO) {
+         const TO = OO.slice(0);
+         return TO[DO] = MO, TO
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L874-L878` → after: `L2774-L2776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2774-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2774-L2776) · [Before (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L874-L878)

```diff
-       toJSON() {
-         return {
-           anchor: this.anchor,
-           head: this.head
-         }
+ 
+       function jD(OO, DO, MO, TO, SO) {
+         return eD(OO, MO(DO), MO, TO, SO)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L880-L882` → after: `L2778-L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2778-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2778-L2795) · [Before (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L880-L882)

```diff
-       static fromJSON(II) {
-         if (!II || "number" != typeof II.anchor || "number" != typeof II.head) throw new RangeError("Invalid JSON representation for SelectionRange");
-         return TI.range(II.anchor, II.head)
+ 
+       function eD(OO, DO, MO, TO, SO) {
+         if (!oO(OO)) return -1;
+         let HO = SO ?? 0,
+           IO = OO.length - 1;
+         for (; HO <= IO;) {
+           const SO = HO + (IO - HO >> 1);
+           switch (TO(MO(OO[SO], SO), DO)) {
+             case -1:
+               HO = SO + 1;
+               break;
+             case 0:
+               return SO;
+             case 1:
+               IO = SO - 1
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L884-L885` → after: `L2797-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2797-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2797-L2809) · [Before (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L884-L885)

```diff
-       static create(II, JI, iI) {
-         return new SI(II, JI, iI)
+ 
+       function yD(OO, DO, MO, TO, SO) {
+         if (OO && OO.length > 0) {
+           const HO = OO.length;
+           if (HO > 0) {
+             let IO = void 0 === TO || TO < 0 ? 0 : TO;
+             const uO = void 0 === SO || IO + SO > HO - 1 ? HO - 1 : IO + SO;
+             let kO;
+             for (arguments.length <= 2 ? (kO = OO[IO], IO++) : kO = MO; IO <= uO;) kO = DO(kO, OO[IO], IO), IO++;
+             return kO
+           }
+         }
+         return MO
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L887-L890` → after: `L2811-L2814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2811-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2811-L2814) · [Before (L887-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L887-L890)

```diff
-     }
-     class TI {
-       constructor(II, JI) {
-         this.Lk = II, this.mainIndex = JI
+       var iD = Object.prototype.hasOwnProperty;
+ 
+       function YD(OO, DO) {
+         return iD.call(OO, DO)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L892-L894` → after: `L2816-L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2816-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2816-L2818) · [Before (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L892-L894)

```diff
-       map(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return II.empty ? this : TI.create(this.Lk.map((iI => iI.map(II, JI))), this.mainIndex)
+ 
+       function WD(OO, DO) {
+         return iD.call(OO, DO) ? OO[DO] : void 0
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L896-L901` → after: `L2820-L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2820-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2820-L2824) · [Before (L896-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L896-L901)

```diff
-       eq(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.Lk.length != II.Lk.length || this.mainIndex != II.mainIndex) return !1;
-         for (let iI = 0; iI < this.Lk.length; iI++)
-           if (!this.Lk[iI].eq(II.Lk[iI], JI)) return !1;
-         return !0
+ 
+       function fD(OO) {
+         const DO = [];
+         for (const MO in OO) iD.call(OO, MO) && DO.push(MO);
+         return DO
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L903-L904` → after: `L2826-L2833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2826-L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2826-L2833) · [Before (L903-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L903-L904)

```diff
-       get main() {
-         return this.Lk[this.mainIndex]
+ 
+       function ND(OO) {
+         const DO = [];
+         do {
+           const MO = Object.getOwnPropertyNames(OO);
+           for (const OO of MO) LD(DO, OO)
+         } while (OO = Object.getPrototypeOf(OO));
+         return DO
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L906-L907` → after: `L2835-L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2835-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2835-L2839) · [Before (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L906-L907)

```diff
-       asSingle() {
-         return 1 == this.Lk.length ? this : new TI([this.main], 0)
+ 
+       function lD(OO) {
+         const DO = [];
+         for (const MO in OO) iD.call(OO, MO) && DO.push(OO[MO]);
+         return DO
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L909-L911` → after: `L2841-L2845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2841-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2841-L2845) · [Before (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L909-L911)

```diff
-       addRange(II) {
-         let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return TI.create([II].concat(this.Lk), JI ? 0 : this.mainIndex + 1)
+ 
+       function dD(OO, DO) {
+         const MO = new Array(OO);
+         for (let TO = 0; TO < OO; TO++) MO[TO] = DO(TO);
+         return MO
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L913-L916` → after: `L2847-L2851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2847-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2847-L2851) · [Before (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L913-L916)

```diff
-       replaceRange(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
-           iI = this.Lk.slice();
-         return iI[JI] = II, TI.create(iI, this.mainIndex)
+ 
+       function qD(OO, DO) {
+         const MO = [];
+         for (const TO of OO) MO.push(DO ? DO(TO) : TO);
+         return MO
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L918-L922` → after: `L2853-L2859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2853-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2853-L2859) · [Before (L918-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L918-L922)

```diff
-       toJSON() {
-         return {
-           Lk: this.Lk.map((II => II.toJSON())),
-           main: this.mainIndex
-         }
+ 
+       function hD(OO) {
+         for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
+         for (const SO of MO)
+           if (void 0 !== SO)
+             for (const DO in SO) YD(SO, DO) && (OO[DO] = SO[DO]);
+         return OO
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L924-L926` → after: `L2861-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2861-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2861-L2872) · [Before (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L924-L926)

```diff
-       static fromJSON(II) {
-         if (!II || !Array.isArray(II.Lk) || "number" != typeof II.main || II.main >= II.Lk.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new TI(II.Lk.map((II => SI.fromJSON(II))), II.main)
+ 
+       function rD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CM;
+         if (OO === DO) return !0;
+         if (!OO || !DO) return !1;
+         for (const TO in OO)
+           if (iD.call(OO, TO)) {
+             if (!iD.call(DO, TO)) return !1;
+             if (!MO(OO[TO], DO[TO])) return !1
+           } for (const TO in DO)
+           if (iD.call(DO, TO) && !iD.call(OO, TO)) return !1;
+         return !0
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L928-L930` → after: `L2874-L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2874-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2874-L2883) · [Before (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L928-L930)

```diff
-       static single(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
-         return new TI([TI.range(II, JI)], 0)
+ 
+       function cD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gM;
+         const TO = new Map;
+         for (let SO = 0; SO < OO.length; SO++) {
+           const HO = OO[SO],
+             IO = DO(HO);
+           void 0 !== IO && TO.set(IO, MO(HO))
+         }
+         return TO
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L932-L938` → after: `L2885-L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2885-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2885-L2891) · [Before (L932-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L932-L938)

```diff
-       static create(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (0 == II.length) throw new RangeError("A selection needs at least one range");
-         for (let iI = 0, pI = 0; pI < II.length; pI++) {
-           let rI = II[pI];
-           if (rI.empty ? rI.from <= iI : rI.from < iI) return TI.normalized(II.slice(), JI);
-           iI = rI.to
+ 
+       function JD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gM;
+         const TO = [];
+         for (let SO = 0; SO < OO.length; SO++) {
+           const HO = OO[SO];
+           TO[DO(HO)] = MO(HO)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L940` → after: `L2893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2893) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L940)

```diff
-         return new TI(II, JI)
+         return TO
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L942-L946` → after: `L2895-L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2895-L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2895-L2903) · [Before (L942-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L942-L946)

```diff
-       static cursor(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           iI = arguments.length > 2 ? arguments[2] : void 0,
-           pI = arguments.length > 3 ? arguments[3] : void 0;
-         return SI.create(II, II, (0 == JI ? 0 : JI < 0 ? 8 : 16) | (null == iI ? 7 : Math.min(6, iI)) | (null !== pI && void 0 !== pI ? pI : 16777215) << 6)
+ 
+       function BD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gM;
+         const TO = bD();
+         for (let SO = 0; SO < OO.length; SO++) {
+           const HO = OO[SO];
+           TO.add(DO(HO), MO(HO))
+         }
+         return TO
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L948-L950` → after: `L2905-L2908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2905-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2905-L2908) · [Before (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L948-L950)

```diff
-       static range(II, JI, iI, pI, rI) {
-         let mI = (null !== iI && void 0 !== iI ? iI : 16777215) << 6 | (null == pI ? 7 : Math.min(6, pI));
-         return rI || II == JI || (rI = JI < II ? 1 : -1), JI < II ? SI.create(JI, II, 48 | mI) : SI.create(II, JI, (rI ? rI < 0 ? 8 : 16 : 0) | mI)
+ 
+       function mD(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gM;
+         return qD(BD(OO, DO).values(), MO)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L952-L962` → after: `L2910-L2917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2910-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2910-L2917) · [Before (L952-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L952-L962)

```diff
-       static normalized(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           iI = II[JI];
-         II.sort(((II, JI) => II.from - JI.from)), JI = II.indexOf(iI);
-         for (let pI = 1; pI < II.length; pI++) {
-           let iI = II[pI],
-             rI = II[pI - 1];
-           if (iI.empty ? iI.from <= rI.to : iI.from < rI.to) {
-             let mI = rI.from,
-               EI = Math.max(iI.to, rI.to);
-             pI <= JI && JI--, II.splice(--pI, 2, iI.anchor > iI.head ? TI.range(EI, mI) : TI.range(mI, EI))
+ 
+       function FD(OO, DO) {
+         const MO = {};
+         if (void 0 !== OO)
+           for (let TO = 0; TO < OO.length; TO++) {
+             const SO = OO[TO],
+               HO = `${DO(SO)}`;
+             (MO[HO] ?? (MO[HO] = [])).push(SO)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L964-L965` → after: `L2919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2919) · [Before (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L964-L965)

```diff
-         }
-         return new TI(II, JI)
+         return MO
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L969-L979` → after: `L2922-L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2922-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2922-L2925) · [Before (L969-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L969-L979)

```diff
-     function dI(II, JI) {
-       for (let iI of II.Lk)
-         if (iI.to > JI) throw new RangeError("Selection points outside of document")
-     }
-     let aI = 0;
-     class OI {
-       constructor(II, JI, iI, pI, rI) {
-         this.combine = II, this.compareInput = JI, this.compare = iI, this.isStatic = pI, this.id = aI++, this.default = II([]), this.extensions = "function" == typeof rI ? rI(this) : rI
-       }
-       get reader() {
-         return this
+       function tD(OO) {
+         const DO = {};
+         for (const MO in OO) iD.call(OO, MO) && (DO[MO] = OO[MO]);
+         return DO
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L981-L983` → after: `L2927-L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2927-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2927-L2932) · [Before (L981-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L981-L983)

```diff
-       static define() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         return new OI(II.combine || (II => II), II.compareInput || ((II, JI) => II === JI), II.compare || (II.combine ? (II, JI) => II === JI : YI), !!II.static, II.enables)
+ 
+       function oD(OO, DO) {
+         const MO = {};
+         for (const TO in DO) iD.call(DO, TO) && (MO[TO] = DO[TO]);
+         for (const TO in OO) iD.call(OO, TO) && (MO[TO] = OO[TO]);
+         return MO
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L985-L986` → after: `L2934-L2936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2934-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2934-L2936) · [Before (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L985-L986)

```diff
-       of(II) {
-         return new RI([], this, 0, II)
+ 
+       function vD(OO, DO) {
+         for (const MO in DO) iD.call(DO, MO) && (OO[MO] = DO[MO])
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L988-L990` → after: `L2938-L2940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2938-L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2938-L2940) · [Before (L988-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L988-L990)

```diff
-       compute(II, JI) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new RI(II, this, 1, JI)
+ 
+       function VD(OO, DO) {
+         return null == DO ? void 0 : DO.bind(OO)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L992-L994` → after: `L2942-L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2942-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2942-L2945) · [Before (L992-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L992-L994)

```diff
-       computeN(II, JI) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new RI(II, this, 2, JI)
+ 
+       function bD() {
+         const OO = new Map;
+         return OO.add = GD, OO.remove = nD, OO
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L996-L997` → after: `L2947-L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2947-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2947-L2950) · [Before (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L996-L997)

```diff
-       from(II, JI) {
-         return JI || (JI = II => II), this.compute([II], (iI => JI(iI.field(II))))
+ 
+       function GD(OO, DO) {
+         let MO = this.get(OO);
+         return void 0 !== MO ? MO.push(DO) : this.set(OO, MO = [DO]), MO
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1001-L1006` → after: `L2953-L2955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2953-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2953-L2955) · [Before (L1001-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1001-L1006)

```diff
-     function YI(II, JI) {
-       return II == JI || II.length == JI.length && II.every(((II, iI) => II === JI[iI]))
-     }
-     class RI {
-       constructor(II, JI, iI, pI) {
-         this.dependencies = II, this.facet = JI, this.type = iI, this.value = pI, this.id = aI++
+       function nD(OO, DO) {
+         const MO = this.get(OO);
+         void 0 !== MO && (bM(MO, DO), MO.length || this.delete(OO))
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1008-L1018` → after: `L2957-L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2957-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2957-L2964) · [Before (L1008-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1008-L1018)

```diff
-       dynamicSlot(II) {
-         var JI;
-         let iI = this.value,
-           pI = this.facet.compareInput,
-           rI = this.id,
-           mI = II[rI] >> 1,
-           EI = 2 == this.type,
-           gI = !1,
-           wI = !1,
-           MI = [];
-         for (let uI of this.dependencies) "doc" == uI ? gI = !0 : "selection" == uI ? wI = !0 : 0 == (1 & (null !== (JI = II[uI.id]) && void 0 !== JI ? JI : 1)) && MI.push(II[uI.id]);
+ 
+       function OM(OO) {
+         const DO = (null == OO ? void 0 : OO.slice()) ?? [];
+         let MO = 0;
+ 
+         function TO() {
+           return MO === DO.length
+         }
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1020-L1024` → after: `L2966-L2974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2966-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2966-L2974) · [Before (L1020-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1020-L1024)

```diff
-           create: II => (II.values[mI] = iI(II), 1),
-           update(II, JI) {
-             if (gI && JI.docChanged || wI && (JI.docChanged || JI.selection) || UI(II, MI)) {
-               let JI = iI(II);
-               if (EI ? !QI(JI, II.values[mI], pI) : !pI(JI, II.values[mI])) return II.values[mI] = JI, 1
+           enqueue: function() {
+             DO.push(...arguments)
+           },
+           dequeue: function() {
+             if (TO()) throw new Error("Queue is empty");
+             const OO = DO[MO];
+             if (DO[MO] = void 0, MO++, MO > 100 && MO > DO.length >> 1) {
+               const OO = DO.length - MO;
+               DO.copyWithin(0, MO), DO.length = OO, MO = 0
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1026` → after: `L2976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2976) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1026)

```diff
-             return 0
+             return OO
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1028-L1035` → after: `L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2978) · [Before (L1028-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1028-L1035)

```diff
-           reconfigure: (II, JI) => {
-             let gI, wI = JI.config.address[rI];
-             if (null != wI) {
-               let rI = uJ(JI, wI);
-               if (this.dependencies.every((iI => iI instanceof OI ? JI.facet(iI) === II.facet(iI) : !(iI instanceof zI) || JI.field(iI, !1) == II.field(iI, !1))) || (EI ? QI(gI = iI(II), rI, pI) : pI(gI = iI(II), rI))) return II.values[mI] = rI, 0
-             } else gI = iI(II);
-             return II.values[mI] = gI, 1
-           }
+           isEmpty: TO
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1040-L1045` → after: `L2982-L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L2982-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L2982-L3043) · [Before (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1040-L1045)

```diff
-     function QI(II, JI, iI) {
-       if (II.length != JI.length) return !1;
-       for (let pI = 0; pI < II.length; pI++)
-         if (!iI(II[pI], JI[pI])) return !1;
-       return !0
-     }
+       function DM(OO, DO) {
+         const MO = new Map;
+         let TO = 0;
+ 
+         function* SO() {
+           for (const OO of MO.values()) MM(OO) ? yield* OO: yield OO
+         }
+         const HO = {
+           has(TO) {
+             const SO = OO(TO);
+             if (!MO.has(SO)) return !1;
+             const HO = MO.get(SO);
+             return MM(HO) ? sO(HO, TO, DO) : DO(HO, TO)
+           },
+           add(SO) {
+             const HO = OO(SO);
+ ... (46 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1047-L1051` → after: `L3045-L3047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3045-L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3045-L3047) · [Before (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1047-L1051)

```diff
-     function UI(II, JI) {
-       let iI = !1;
-       for (let pI of JI) 1 & MJ(II, pI) && (iI = !0);
-       return iI
-     }
+       function MM(OO) {
+         return Array.isArray(OO)
+       }
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1053-L1057` → after: `L3049-L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3049-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3049-L3051) · [Before (L1053-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1053-L1057)

```diff
-     function lI(II, JI, iI) {
-       let pI = iI.map((JI => II[JI.id])),
-         rI = iI.map((II => II.type)),
-         mI = pI.filter((II => !(1 & II))),
-         EI = II[JI.id] >> 1;
+       function TM(OO) {
+         return MM(OO) ? OO : [OO]
+       }
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1060-L1067` → after: `L3054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3054) · [Before (L1060-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1060-L1067)

```diff
-         let iI = [];
-         for (let JI = 0; JI < pI.length; JI++) {
-           let mI = uJ(II, pI[JI]);
-           if (2 == rI[JI])
-             for (let II of mI) iI.push(II);
-           else iI.push(mI)
-         }
-         return JI.combine(iI)
+         return "string" === typeof OO
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1069-L1158` → after: `L3056-L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3056-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3056-L3058) · [Before (L1069-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1069-L1158)

```diff
-       return {
-         create(II) {
-           for (let JI of pI) MJ(II, JI);
-           return II.values[EI] = gI(II), 1
-         },
-         update(II, iI) {
-           if (!UI(II, mI)) return 0;
-           let pI = gI(II);
-           return JI.compare(pI, II.values[EI]) ? 0 : (II.values[EI] = pI, 1)
-         },
-         reconfigure(II, rI) {
-           let mI = UI(II, pI),
-             wI = rI.config.facets[JI.id],
-             MI = rI.facet(JI);
-           if (wI && !mI && YI(iI, wI)) return II.values[EI] = MI, 0;
-           let uI = gI(II);
- ... (74 more removed lines; see GitHub link above)
+ 
+       function HM(OO) {
+         return "number" === typeof OO
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1160-L1161` → after: `L3060-L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3060-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3060-L3062) · [Before (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1160-L1161)

```diff
-       get(II) {
-         return II.config.compartments.get(this)
+ 
+       function IM(OO, DO) {
+         return void 0 !== OO && DO(OO) ? OO : void 0
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1163-L1166` → after: `L3064-L3066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3064-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3064-L3066) · [Before (L1163-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1163-L1166)

```diff
-     }
-     class gJ {
-       constructor(II, JI) {
-         this.compartment = II, this.inner = JI
+ 
+       function uM(OO, DO) {
+         return void 0 !== OO && DO(OO) ? OO : XT.fail(`Invalid cast. The supplied value ${OO} did not pass the test '${XT.getFunctionName(DO)}'.`)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1168-L1171` → after: `L3068-L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3068-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3068-L3072) · [Before (L1168-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1168-L1171)

```diff
-     }
-     class wJ {
-       constructor(II, JI, iI, pI, rI, mI) {
-         for (this.base = II, this.compartments = JI, this.dynamicSlots = iI, this.address = pI, this.staticValues = rI, this.facets = mI, this.statusTemplate = []; this.statusTemplate.length < iI.length;) this.statusTemplate.push(0)
+ 
+       function kM(OO) {}
+ 
+       function aM() {
+         return !1
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1173-L1175` → after: `L3074-L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3074-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3074-L3076) · [Before (L1173-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1173-L1175)

```diff
-       staticFacet(II) {
-         let JI = this.address[II.id];
-         return null == JI ? II.default : this.staticValues[JI >> 1]
+ 
+       function QM() {
+         return !0
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1191-L1310` → after: `L3079-L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3079-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3079-L3081) · [Before (L1191-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1191-L1310)

```diff
-             function mI(II, EI) {
-               let gI = rI.get(II);
-               if (null != gI) {
-                 if (gI <= EI) return;
-                 let JI = pI[gI].indexOf(II);
-                 JI > -1 && pI[gI].splice(JI, 1), II instanceof gJ && iI.delete(II.compartment)
-               }
-               if (rI.set(II, EI), Array.isArray(II))
-                 for (let JI of II) mI(JI, EI);
-               else if (II instanceof gJ) {
-                 if (iI.has(II.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
-                 let pI = JI.get(II.compartment) || II.inner;
-                 iI.set(II.compartment, pI), mI(pI, EI)
-               } else if (II instanceof mJ) mI(II.inner, II.prec);
-               else if (II instanceof zI) pI[EI].push(II), II.provides && mI(II.provides, EI);
-               else if (II instanceof RI) pI[EI].push(II), II.facet.extensions && mI(II.facet.extensions, JJ);
- ... (104 more removed lines; see GitHub link above)
+       function LM() {}
+ 
+       function gM(OO) {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1313-L1317` → after: `L3084-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3084-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3084-L3086) · [Before (L1313-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1313-L1317)

```diff
-     }
-     ZJ.reconfigure = ZJ.define(), ZJ.appendConfig = ZJ.define();
-     class KJ {
-       constructor(II, JI, iI, pI, rI, mI) {
-         this.startState = II, this.changes = JI, this.selection = iI, this.effects = pI, this.annotations = rI, this.scrollIntoView = mI, this._doc = null, this._state = null, iI && dI(iI, JI.newLength), rI.some((II => II.type == KJ.time)) || (this.annotations = rI.concat(KJ.time … [truncated]
+ 
+       function zM(OO) {
+         return OO.toLowerCase()
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1319-L1320` → after: `L3088-L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3088-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3088-L3091) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1319-L1320)

```diff
-       static create(II, JI, iI, pI, rI, mI) {
-         return new KJ(II, JI, iI, pI, rI, mI)
+       var EM = /[^\u0130\u0131\u00DFa-z0-9\\/:\-_. ]+/g;
+ 
+       function PM(OO) {
+         return EM.test(OO) ? OO.replace(EM, zM) : OO
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1322-L1323` → after: `L3093-L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3093-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3093-L3095) · [Before (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1322-L1323)

```diff
-       get newDoc() {
-         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+ 
+       function xM() {
+         throw new Error("Not implemented")
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1325-L1326` → after: `L3097-L3100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3097-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3097-L3100) · [Before (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1325-L1326)

```diff
-       get newSelection() {
-         return this.selection || this.startState.selection.map(this.changes)
+ 
+       function XM(OO) {
+         let DO;
+         return () => (OO && (DO = OO(), OO = void 0), DO)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1328-L1329` → after: `L3102-L3109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3102-L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3102-L3109) · [Before (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1328-L1329)

```diff
-       get state() {
-         return this._state || this.startState.applyTransaction(this), this._state
+ 
+       function pM(OO) {
+         const DO = new Map;
+         return MO => {
+           const TO = `${typeof MO}:${MO}`;
+           let SO = DO.get(TO);
+           return void 0 !== SO || DO.has(TO) || (SO = OO(MO), DO.set(TO, SO)), SO
+         }
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1331-L1333` → after: `L3111-L3114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3111-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3111-L3114) · [Before (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1331-L1333)

```diff
-       annotation(II) {
-         for (let JI of this.annotations)
-           if (JI.type == II) return JI.value
+       var wM = (OO => (OO[OO.None = 0] = "None", OO[OO.Normal = 1] = "Normal", OO[OO.Aggressive = 2] = "Aggressive", OO[OO.VeryAggressive = 3] = "VeryAggressive", OO))(wM || {});
+ 
+       function CM(OO, DO) {
+         return OO === DO
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1335-L1336` → after: `L3116-L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3116-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3116-L3118) · [Before (L1335-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1335-L1336)

```diff
-       get docChanged() {
-         return !this.changes.empty
+ 
+       function ZM(OO, DO) {
+         return OO === DO || void 0 !== OO && void 0 !== DO && OO.toUpperCase() === DO.toUpperCase()
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1338-L1339` → after: `L3120-L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3120-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3120-L3122) · [Before (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1338-L1339)

```diff
-       get reconfigured() {
-         return this.startState.config != this.state.config
+ 
+       function KM(OO, DO) {
+         return CM(OO, DO)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1341-L1343` → after: `L3124-L3126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3124-L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3124-L3126) · [Before (L1341-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1341-L1343)

```diff
-       isUserEvent(II) {
-         let JI = this.annotation(KJ.userEvent);
-         return !(!JI || !(JI == II || JI.length > II.length && JI.slice(0, II.length) == II && "." == JI[II.length]))
+ 
+       function UM(OO, DO) {
+         return OO === DO ? 0 : void 0 === OO ? -1 : void 0 === DO ? 1 : OO < DO ? -1 : 1
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1347-L1474` → after: `L3129-L3130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3129-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3129-L3130) · [Before (L1347-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1347-L1474)

```diff
-     function yJ(II, JI) {
-       let iI = [];
-       for (let pI = 0, rI = 0;;) {
-         let mI, EI;
-         if (pI < II.length && (rI == JI.length || JI[rI] >= II[pI])) mI = II[pI++], EI = II[pI++];
-         else {
-           if (!(rI < JI.length)) return iI;
-           mI = JI[rI++], EI = JI[rI++]
-         }!iI.length || iI[iI.length - 1] < mI ? iI.push(mI, EI) : iI[iI.length - 1] < EI && (iI[iI.length - 1] = EI)
-       }
-     }
- 
-     function cJ(II, JI, iI) {
-       var pI;
-       let rI, mI, EI;
-       return iI ? (rI = JI.changes, mI = WI.empty(JI.changes.length), EI = II.changes.compose(JI.changes)) : (rI = JI.changes.map(II.changes), mI = II.changes.mapDesc(JI.changes, !0), EI = II.changes.compose(rI)), {
- ... (112 more removed lines; see GitHub link above)
+       function sM(OO, DO) {
+         return UM(OO, DO)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1476-L1488` → after: `L3132-L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3132-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3132-L3134) · [Before (L1476-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1476-L1488)

```diff
-       applyTransaction(II) {
-         let JI, iI = this.config,
-           {
-             base: pI,
-             compartments: rI
-           } = iI;
-         for (let EI of II.effects) EI.is(EJ.reconfigure) ? (iI && (rI = new Map, iI.compartments.forEach(((II, JI) => rI.set(JI, II))), iI = null), rI.set(EI.value.compartment, EI.value.extension)) : EI.is(ZJ.reconfigure) ? (iI = null, pI = EI.value) : EI.is(ZJ.appendConfig) && ( … [truncated]
-         if (iI) JI = II.startState.values.slice();
-         else {
-           iI = wJ.resolve(pI, rI, this), JI = new GJ(iI, this.doc, this.selection, iI.dynamicSlots.map((() => null)), ((II, JI) => JI.reconfigure(II, this)), null).values
-         }
-         let mI = II.startState.facet(kJ) ? II.newSelection : II.newSelection.asSingle();
-         new GJ(iI, II.newDoc, mI, JI, ((JI, iI) => iI.update(JI, II)), II)
+ 
+       function AM(OO, DO) {
+         return sM(null == OO ? void 0 : OO.start, null == DO ? void 0 : DO.start) || sM(null == OO ? void 0 : OO.length, null == DO ? void 0 : DO.length)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1490-L1498` → after: `L3136-L3139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3136-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3136-L3139) · [Before (L1490-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1490-L1498)

```diff
-       replaceSelection(II) {
-         return "string" == typeof II && (II = this.toText(II)), this.changeByRange((JI => ({
-           changes: {
-             from: JI.from,
-             to: JI.to,
-             insert: II
-           },
-           range: TI.cursor(JI.from + II.length)
-         })))
+ 
+       function RM(OO, DO, MO) {
+         for (let TO = 0; TO < OO.length; TO++) DO = Math.max(DO, MO(OO[TO]));
+         return DO
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1500-L1518` → after: `L3141-L3143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3141-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3141-L3143) · [Before (L1500-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1500-L1518)

```diff
-       changeByRange(II) {
-         let JI = this.selection,
-           iI = II(JI.Lk[0]),
-           pI = this.changes(iI.changes),
-           rI = [iI.range],
-           mI = NJ(iI.effects);
-         for (let EI = 1; EI < JI.Lk.length; EI++) {
-           let iI = II(JI.Lk[EI]),
-             gI = this.changes(iI.changes),
-             wI = gI.map(pI);
-           for (let II = 0; II < EI; II++) rI[II] = rI[II].map(wI);
-           let MI = pI.mapDesc(gI, !0);
-           rI.push(iI.range.map(MI)), pI = pI.compose(wI), mI = ZJ.mapEffects(mI, wI).concat(ZJ.mapEffects(NJ(iI.effects), MI))
-         }
-         return {
-           changes: pI,
- ... (3 more removed lines; see GitHub link above)
+ 
+       function jM(OO, DO) {
+         return yD(OO, ((OO, MO) => -1 === DO(OO, MO) ? OO : MO))
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1520-L1522` → after: `L3145-L3147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3145-L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3145-L3147) · [Before (L1520-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1520-L1522)

```diff
-       changes() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-         return II instanceof WI ? II : WI.of(II, this.doc.length, this.facet(GJ.lineSeparator))
+ 
+       function eM(OO, DO) {
+         return OO === DO ? 0 : void 0 === OO ? -1 : void 0 === DO ? 1 : (OO = OO.toUpperCase()) < (DO = DO.toUpperCase()) ? -1 : OO > DO ? 1 : 0
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1524-L1525` → after: `L3149-L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3149-L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3149-L3151) · [Before (L1524-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1524-L1525)

```diff
-       toText(II) {
-         return DI.of(II.split(this.facet(GJ.lineSeparator) || AI))
+ 
+       function yM(OO, DO) {
+         return OO === DO ? 0 : void 0 === OO ? -1 : void 0 === DO ? 1 : (OO = OO.toLowerCase()) < (DO = DO.toLowerCase()) ? -1 : OO > DO ? 1 : 0
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1527-L1530` → after: `L3153-L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3153-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3153-L3155) · [Before (L1527-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1527-L1530)

```diff
-       sliceDoc() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
-         return this.doc.sliceString(II, JI, this.lineBreak)
+ 
+       function iM(OO, DO) {
+         return UM(OO, DO)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1532-L1534` → after: `L3157-L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3157-L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3157-L3159) · [Before (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1532-L1534)

```diff
-       facet(II) {
-         let JI = this.config.address[II.id];
-         return null == JI ? II.default : (MJ(this, JI), uJ(this, JI))
+ 
+       function YM(OO) {
+         return OO ? eM : iM
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1536-L1545` → after: `L3161-L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3161-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3161-L3176) · [Before (L1536-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1536-L1545)

```diff
-       toJSON(II) {
-         let JI = {
-           doc: this.sliceDoc(),
-           selection: this.selection.toJSON()
-         };
-         if (II)
-           for (let iI in II) {
-             let pI = II[iI];
-             pI instanceof zI && null != this.config.address[pI.id] && (JI[iI] = pI.spec.toJSON(this.field(II[iI]), this))
-           }
+       var WM, fM, NM = (() => function(OO) {
+         const DO = new Intl.Collator(OO, {
+           usage: "sort",
+           sensitivity: "variant",
+           numeric: !0
+         }).compare;
+         return (OO, MO) => function(OO, DO, MO) {
+           if (OO === DO) return 0;
+           if (void 0 === OO) return -1;
+           if (void 0 === DO) return 1;
+           const TO = MO(OO, DO);
+           return TO < 0 ? -1 : TO > 0 ? 1 : 0
+         }(OO, MO, DO)
+       })();
+ 
+       function lM() {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1548-L1570` → after: `L3179-L3181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3179-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3179-L3181) · [Before (L1548-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1548-L1570)

```diff
-       static fromJSON(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           iI = arguments.length > 2 ? arguments[2] : void 0;
-         if (!II || "string" != typeof II.doc) throw new RangeError("Invalid JSON representation for EditorState");
-         let pI = [];
-         if (iI)
-           for (let rI in iI)
-             if (Object.prototype.hasOwnProperty.call(II, rI)) {
-               let JI = iI[rI],
-                 mI = II[rI];
-               pI.push(JI.init((II => JI.spec.fromJSON(mI, II))))
-             } return GJ.create({
-           doc: II.doc,
-           selection: TI.fromJSON(II.selection),
-           extensions: JI.extensions ? pI.concat([JI.extensions]) : pI
-         })
- ... (7 more removed lines; see GitHub link above)
+ 
+       function dM(OO) {
+         fM !== OO && (fM = OO, WM = void 0)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1572-L1573` → after: `L3183-L3185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3183-L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3183-L3185) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1572-L1573)

```diff
-       get tabSize() {
-         return this.facet(GJ.tabSize)
+ 
+       function qM(OO, DO) {
+         return WM ?? (WM = NM(fM)), WM(OO, DO)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1575-L1576` → after: `L3187-L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3187-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3187-L3189) · [Before (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1575-L1576)

```diff
-       get lineBreak() {
-         return this.facet(GJ.lineSeparator) || "\n"
+ 
+       function hM(OO, DO, MO, TO) {
+         return OO === DO ? 0 : void 0 === OO ? -1 : void 0 === DO ? 1 : TO(OO[MO], DO[MO])
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1578-L1579` → after: `L3191-L3193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3191-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3191-L3193) · [Before (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1578-L1579)

```diff
-       get readOnly() {
-         return this.facet(XJ)
+ 
+       function rM(OO, DO) {
+         return sM(OO ? 1 : 0, DO ? 1 : 0)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1581-L1597` → after: `L3195-L3208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3195-L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3195-L3208) · [Before (L1581-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1581-L1597)

```diff
-       phrase(II) {
-         for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
-         for (let rI of this.facet(GJ.phrases))
-           if (Object.prototype.hasOwnProperty.call(rI, II)) {
-             II = rI[II];
-             break
-           } return iI.length && (II = II.replace(/\$(\$|\d*)/g, ((II, JI) => {
-           if ("$" == JI) return "$";
-           let pI = +(JI || 1);
-           return !pI || pI > iI.length ? II : iI[pI - 1]
-         }))), II
-       }
-       languageDataAt(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
-           pI = [];
-         for (let rI of this.facet(xJ))
- ... (1 more removed lines; see GitHub link above)
+ 
+       function cM(OO, DO, MO) {
+         const TO = Math.max(2, Math.floor(.34 * OO.length));
+         let SO, HO = Math.floor(.4 * OO.length) + 1;
+         for (const IO of DO) {
+           const DO = MO(IO);
+           if (void 0 !== DO && Math.abs(DO.length - OO.length) <= TO) {
+             if (DO === OO) continue;
+             if (DO.length < 3 && DO.toLowerCase() !== OO.toLowerCase()) continue;
+             const MO = JM(OO, DO, HO - .1);
+             if (void 0 === MO) continue;
+             XT.assert(MO < HO), HO = MO, SO = IO
+           }
+         }
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1600-L1618` → after: `L3211-L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3211-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3211-L3232) · [Before (L1600-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1600-L1618)

```diff
-       charCategorizer(II) {
-         let JI = this.languageDataAt("wordChars", II);
-         return WJ(JI.length ? JI[0] : "")
-       }
-       wordAt(II) {
-         let {
-           text: JI,
-           from: iI,
-           length: pI
-         } = this.doc.lineAt(II), rI = this.charCategorizer(II), mI = II - iI, EI = II - iI;
-         for (; mI > 0;) {
-           let II = nI(JI, mI, !1);
-           if (rI(JI.slice(II, mI)) != AJ.Word) break;
-           mI = II
-         }
-         for (; EI < pI;) {
- ... (3 more removed lines; see GitHub link above)
+ 
+       function JM(OO, DO, MO) {
+         let TO = new Array(DO.length + 1),
+           SO = new Array(DO.length + 1);
+         const HO = MO + .01;
+         for (let uO = 0; uO <= DO.length; uO++) TO[uO] = uO;
+         for (let uO = 1; uO <= OO.length; uO++) {
+           const IO = OO.charCodeAt(uO - 1),
+             kO = Math.ceil(uO > MO ? uO - MO : 1),
+             aO = Math.floor(DO.length > MO + uO ? MO + uO : DO.length);
+           SO[0] = uO;
+           let QO = uO;
+           for (let OO = 1; OO < kO; OO++) SO[OO] = HO;
+           for (let MO = kO; MO <= aO; MO++) {
+             const HO = OO[uO - 1].toLowerCase() === DO[MO - 1].toLowerCase() ? TO[MO - 1] + .1 : TO[MO - 1] + 2,
+               kO = IO === DO.charCodeAt(MO - 1) ? TO[MO - 1] : Math.min(TO[MO] + 1, SO[MO - 1] + 1, HO);
+ ... (6 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1620` → after: `L3234-L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3234-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3234-L3235) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1620)

```diff
-         return mI == EI ? null : TI.range(mI + iI, EI + iI)
+         const IO = TO[DO.length];
+         return IO > MO ? void 0 : IO
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1624-L1656` → after: `L3238-L3240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3238-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3238-L3240) · [Before (L1624-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1624-L1656)

```diff
-     function jJ(II, JI) {
-       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         pI = {};
-       for (let rI of II)
-         for (let II of Object.keys(rI)) {
-           let JI = rI[II],
-             mI = pI[II];
-           if (void 0 === mI) pI[II] = JI;
-           else if (mI === JI || void 0 === JI);
-           else {
-             if (!Object.hasOwnProperty.call(iI, II)) throw new Error("Config merge conflict for field " + II);
-             pI[II] = iI[II](mI, JI)
-           }
-         }
-       for (let rI in JI) void 0 === pI[rI] && (pI[rI] = JI[rI]);
-       return pI
- ... (17 more removed lines; see GitHub link above)
+       function BM(OO, DO, MO) {
+         const TO = OO.length - DO.length;
+         return TO >= 0 && (MO ? ZM(OO.slice(TO), DO) : OO.indexOf(DO, TO) === TO)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1660-L1669` → after: `L3243-L3244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3243-L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3243-L3244) · [Before (L1660-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1660-L1669)

```diff
-     function fJ(II, JI) {
-       return II == JI || II.constructor == JI.constructor && II.eq(JI)
-     }
-     oJ.prototype.startSide = oJ.prototype.endSide = 0, oJ.prototype.point = !1, oJ.prototype.mapMode = VI.TrackDel;
-     class sJ {
-       constructor(II, JI, iI) {
-         this.from = II, this.to = JI, this.value = iI
-       }
-       static create(II, JI, iI) {
-         return new sJ(II, JI, iI)
+       function mM(OO, DO) {
+         return BM(OO, DO) ? OO.slice(0, OO.length - DO.length) : OO
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1673-L1678` → after: `L3247-L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3247-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3247-L3248) · [Before (L1673-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1673-L1678)

```diff
-     function tJ(II, JI) {
-       return II.from - JI.from || II.value.startSide - JI.value.startSide
-     }
-     class SJ {
-       constructor(II, JI, iI, pI) {
-         this.from = II, this.to = JI, this.value = iI, this.AiI = pI
+       function FM(OO, DO) {
+         return BM(OO, DO) ? OO.slice(0, OO.length - DO.length) : void 0
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1680-L1717` → after: `L3250-L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3250-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3250-L3266) · [Before (L1680-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1680-L1717)

```diff
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(II, JI, iI) {
-         let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           rI = iI ? this.to : this.from;
-         for (let mI = pI, EI = rI.length;;) {
-           if (mI == EI) return mI;
-           let pI = mI + EI >> 1,
-             gI = rI[pI] - II || (iI ? this.value[pI].endSide : this.value[pI].startSide) - JI;
-           if (pI == mI) return gI >= 0 ? mI : EI;
-           gI >= 0 ? EI = pI : mI = pI + 1
-         }
-       }
-       between(II, JI, iI, pI) {
-         for (let rI = this.findIndex(JI, -1e9, !0), mI = this.findIndex(iI, 1e9, !1, rI); rI < mI; rI++)
- ... (22 more removed lines; see GitHub link above)
+ 
+       function tM(OO) {
+         let DO = OO.length;
+         for (let MO = DO - 1; MO > 0; MO--) {
+           let TO = OO.charCodeAt(MO);
+           if (TO >= 48 && TO <= 57)
+             do {
+               --MO, TO = OO.charCodeAt(MO)
+             } while (MO > 0 && TO >= 48 && TO <= 57);
+           else {
+             if (!(MO > 4) || 110 !== TO && 78 !== TO) break;
+             if (--MO, TO = OO.charCodeAt(MO), 105 !== TO && 73 !== TO) break;
+             if (--MO, TO = OO.charCodeAt(MO), 109 !== TO && 77 !== TO) break;
+             --MO, TO = OO.charCodeAt(MO)
+           }
+           if (45 !== TO && 46 !== TO) break;
+ ... (1 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1720-L1723` → after: `L3270-L3274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3270-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3270-L3274) · [Before (L1720-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1720-L1723)

```diff
-     }
-     class TJ {
-       constructor(II, JI, iI, pI) {
-         this.chunkPos = II, this.chunk = JI, this.nextLayer = iI, this.AiI = pI
+ 
+       function oM(OO, DO) {
+         for (let MO = 0; MO < OO.length; MO++)
+           if (OO[MO] === DO) return vM(OO, MO), !0;
+         return !1
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1725-L1726` → after: `L3276-L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3276-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3276-L3279) · [Before (L1725-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1725-L1726)

```diff
-       static create(II, JI, iI, pI) {
-         return new TJ(II, JI, iI, pI)
+ 
+       function vM(OO, DO) {
+         for (let MO = DO; MO < OO.length - 1; MO++) OO[MO] = OO[MO + 1];
+         OO.pop()
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1728-L1730` → after: `L3281-L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3281-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3281-L3283) · [Before (L1728-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1728-L1730)

```diff
-       get length() {
-         let II = this.chunk.length - 1;
-         return II < 0 ? 0 : Math.max(this.chunkEnd(II), this.nextLayer.length)
+ 
+       function VM(OO, DO) {
+         OO[DO] = OO[OO.length - 1], OO.pop()
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1732-L1736` → after: `L3285-L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3285-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3285-L3291) · [Before (L1732-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1732-L1736)

```diff
-       get size() {
-         if (this.isEmpty) return 0;
-         let II = this.nextLayer.size;
-         for (let JI of this.chunk) II += JI.value.length;
-         return II
+ 
+       function bM(OO, DO) {
+         return function(OO, DO) {
+           for (let MO = 0; MO < OO.length; MO++)
+             if (DO(OO[MO])) return VM(OO, MO), !0;
+           return !1
+         }(OO, (OO => OO === DO))
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1738-L1739` → after: `L3293-L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3293-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3293-L3295) · [Before (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1738-L1739)

```diff
-       chunkEnd(II) {
-         return this.chunkPos[II] + this.chunk[II].length
+ 
+       function GM(OO) {
+         return OO ? gM : PM
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L1741` → after: `L3297-L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/371.js#L3297-L3298) · [Before (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/371.js#L1741)

```diff
-       update(II) {
+ 
+       function nM(OO) {
```
