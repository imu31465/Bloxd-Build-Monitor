# Changed — Bundle Modifications Report (Part 024 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `24 / 98` (**355** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 61. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1555-L1557` → after: `L1107-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1107-L1109) · [Before (L1555-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1555-L1557)

```diff
-         label: Kx,
-         gold: rx = !1,
-         surface: Bx
+         onChange: gp,
+         showAll: Tp,
+         disabled: Ip = !1
```

#### 62. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1559-L1570` → after: `L1111-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1111-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1111-L1137) · [Before (L1559-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1559-L1570)

```diff
-       return (0, Tx.jsxs)(fx.b, {
-         level: 2,
-         surface: Bx,
-         className: "MatchStat",
-         children: [(0, Tx.jsxs)("b", {
-           className: vx()("FullyFancyText", {
-             Gold: rx
-           }),
-           children: [Ex, Hx]
-         }), (0, Tx.jsx)("span", {
-           className: "SmallTextBold",
-           children: Kx
+       const {
+         t: lp
+       } = (0, ap.D)();
+       return (0, Bp.jsxs)("div", {
+         className: zp()("BloxdForm GamemodeForm", {
+           BasicOptions: !Tp
+         }),
+         children: [(0, Bp.jsx)("div", {
+           className: "SectionTitle",
+           children: lp("classic:defaultGamemode")
+         }), (0, Bp.jsx)(Zp.b, {
+           level: 2,
+           className: "SectionBody",
+           children: Op.C.map((pp => Tp || (0, Op.y)(pp) ? (0, Bp.jsx)("button", {
+             type: "button",
+             className: zp()("WorldGamemode", {
+ ... (11 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1579-L1581` → after: `L1151-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1151-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1151-L1178) · [Before (L1579-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1579-L1581)

```diff
-       return (0, Tx.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: Ex
+       const {
+         t: jp
+       } = (0, ap.D)();
+       return (0, Bp.jsxs)("div", {
+         className: zp()("BloxdForm MapTypeForm", {
+           BasicOptions: !Ip
+         }),
+         children: [(0, Bp.jsx)("div", {
+           className: "SectionTitle",
+           children: jp("customLobby:mapType")
+         }), (0, Bp.jsx)(Zp.b, {
+           level: 2,
+           className: "SectionBody",
+           children: op.map((pp => Ip || (0, Op.A)(pp) ? (0, Bp.jsx)("button", {
+             type: "button",
+             className: zp()("MapType", {
+ ... (12 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1585-L1599` → after: `L1182-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1182-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1182-L1184) · [Before (L1585-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1585-L1599)

```diff
-   64247: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx
-     });
-     var Kx = Hx(76),
-       rx = Hx(4058);
- 
-     function vx(xx) {
-       (0, Kx.useEffect)((() => {
-         if (!xx) return;
-         const Ex = (0, rx.H)(rx.D);
-         return () => {
-           Ex(), (0, rx.n)()
-         }
-       }), [xx])
+   7649: (pp, op, gp) => {
+     function Zp(pp, op) {
+       return Op(pp, op)
```

#### 65. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1611` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1188) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1611)

```diff
-       return xx >= Ex - rx
+       return Op(zp(pp), zp(op))
```

#### 66. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1614-L1623` → after: `L1191-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1191-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1191-L1202) · [Before (L1614-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1614-L1623)

```diff
-     function Bx(xx, Ex) {
-       var Hx;
-       const rx = (0, Kx.useRef)(performance.now()),
-         Bx = (0, Kx.useRef)(Ex);
-       !Ex && Bx.current && (rx.current = performance.now()), Bx.current = Ex;
-       const ox = (0, Kx.useRef)(null);
-       return xx && vx(xx.at, rx.current) && (ox.current = {
-         diedAt: rx.current,
-         wire: xx.wire
-       }), (null === (Hx = ox.current) || void 0 === Hx ? void 0 : Hx.diedAt) === rx.current ? ox.current.wire : null
+     function zp(pp) {
+       var op, gp, Zp, Tp, zp;
+       return {
+         textureOverrides: null !== (op = pp.textureOverrides) && void 0 !== op ? op : {},
+         modelOverrides: null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {},
+         skyBoxes: null !== (Zp = pp.skyBoxes) && void 0 !== Zp ? Zp : {},
+         customCss: null !== (Tp = pp.customCss) && void 0 !== Tp ? Tp : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (zp = pp.animations) && void 0 !== zp ? zp : {}
+       }
```

#### 67. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1638` → after: `L1206-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1206-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1206-L1211) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1638)

```diff
-       (0, Kx.d)(null === Ex ? null : xx, Ex, rx)
+       if (pp === op) return !0;
+       if ("object" !== typeof pp || "object" !== typeof op || null === pp || null === op || Array.isArray(pp) !== Array.isArray(op)) return !1;
+       const gp = pp,
+         Zp = op,
+         Tp = Object.keys(gp);
+       return Tp.length === Object.keys(Zp).length && Tp.every((pp => Object.prototype.hasOwnProperty.call(Zp, pp) && Op(gp[pp], Zp[pp])))
```

#### 68. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1643-L1690` → after: `L1214-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1214-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1214-L1216) · [Before (L1643-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1643-L1690)

```diff
-       d: () => ox
-     });
-     var Kx = Hx(76),
-       rx = Hx(37679),
-       vx = Hx(30),
-       Bx = Hx(2185);
- 
-     function ox(xx, Ex, Hx, ox) {
-       const fx = (0, Kx.useRef)(ox);
-       fx.current = ox, (0, Kx.useLayoutEffect)((() => {
-         if (!xx) return;
-         const {
-           offsetVar: Ex,
-           gapRem: Kx,
-           find: ox,
-           watch: cx
- ... (32 more removed lines; see GitHub link above)
+       b: () => Tp,
+       c: () => Zp
+     })
```

#### 69. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1692` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1218) · [Before (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1692)

```diff
-   64236: (xx, Ex, Hx) => {
+   7646: (pp, op, gp) => {
```

#### 70. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1694` → after: `L1220-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1220-L1221) · [Before (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1694)

```diff
-       b: () => rx
+       b: () => Op,
+       e: () => Dp
```

#### 71. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1696` → after: `L1223-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1223-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1223-L1225) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1696)

```diff
-     var Kx = Hx(76);
+     var Zp = gp(2994),
+       Tp = gp(7649);
+     let zp = null;
```

#### 72. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1699-L1737` → after: `L1228-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1228-L1229) · [Before (L1699-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1699-L1737)

```diff
-       const [Ex, Hx] = (0, Kx.useReducer)((xx => xx + 1), 0);
-       (0, Kx.useEffect)((() => {
-         const Ex = xx - performance.now();
-         if (0 === xx || Ex <= 0) return;
-         const Kx = window.setTimeout(Hx, Math.ceil(Ex));
-         return () => {
-           window.clearTimeout(Kx)
-         }
-       }), [xx, Ex])
-     }
-   },
-   40256: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => rx,
-       i: () => vx
-     });
- ... (23 more removed lines; see GitHub link above)
+       zp = {
+         pack: pp.metaData.id === Zp.e ? null : pp
```

#### 73. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1742-L1745` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1234) · [Before (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1742-L1745)

```diff
-       const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
-       return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
-         Hx(xx.get())
-       })))), [xx]), Ex
+       return !(null === zp || !(0, Tp.c)(zp.pack, pp)) && (zp = null, !0)
```

#### 74. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1748-L1765` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/136.js#L1237) · [Before (L1748-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/136.js#L1748-L1765)

```diff
-   64186: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => ox,
-       e: () => vx,
-       i: () => Bx,
-       m: () => Kx,
-       n: () => rx
-     });
-     const Kx = "lobbyMapVote";
- 
-     function rx(xx, Ex) {
-       const Hx = xx.reduce(((xx, Ex) => xx + Ex[5]), 0);
-       return 0 === Hx ? 0 === xx.length ? 0 : Math.round(100 / xx.length) : Math.round(xx[Ex][5] / Hx * 100)
-     }
-     const vx = "lobbyMapAdd",
-       Bx = "lobbyMapAddShown",
- ... (2 more removed lines; see GitHub link above)
+   37600: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L17` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L4-L5) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L4-L17)

```diff
-   7306: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => hx,
-       f: () => px,
-       h: () => Px
-     });
-     var Kx = Hx(1475),
-       rx = (Hx(7314), Hx(1391)),
-       vx = Hx(1311),
-       Bx = Hx.n(vx),
-       ox = Hx(1670),
-       fx = (Hx(76), Hx(6256)),
-       cx = Hx(1700),
-       Tx = Hx(1482);
+   7603: (pp, op, gp) => {
+     var Zp = gp(7610);
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L19-L54` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L7) · [Before (L19-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L19-L54)

```diff
-     function px(xx) {
-       let {
-         children: Ex,
-         label: Hx,
-         className: vx,
-         circleInfoText: fx,
-         disabled: px,
-         onLabelClick: hx
-       } = xx;
-       const {
-         t: Px
-       } = (0, rx.J)(), Zx = (0, Tx.jsxs)(Kx.b, {
-         level: 2,
-         surface: "panel",
-         className: Bx()("Label", {
-           ClickableLabel: void 0 !== hx
- ... (20 more removed lines; see GitHub link above)
+     function Tp() {}
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L56-L79` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L9-L16) · [Before (L56-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L56-L79)

```diff
-     function hx(xx) {
-       let {
-         checked: Ex,
-         setChecked: Hx,
-         disabled: rx = !1
-       } = xx;
-       return (0, Tx.jsx)(Kx.b, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": rx || void 0,
-         onClick: xx => {
-           rx || Hx(!Ex)
-         },
-         children: (0, Tx.jsx)(fx.d, {
- ... (8 more removed lines; see GitHub link above)
+     function zp() {}
+     zp.resetWarningCache = Tp, pp.exports = function() {
+       function pp(pp, op, gp, Tp, zp, Op) {
+         if (Op !== Zp) {
+           var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw Dp.name = "Invariant Violation", Dp
+         }
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L81-L101` → after: `L18-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L18-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L18-L45) · [Before (L81-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L81-L101)

```diff
-     function Px(xx) {
-       let {
-         checked: Ex,
-         setChecked: Hx,
-         disabled: Kx
-       } = xx;
-       return (0, Tx.jsx)("div", {
-         className: Bx()("SwitchContainer", {
-           SwitchContainerDisabled: Kx
-         }),
-         onClick: () => {
-           Kx || Hx(!Ex)
-         },
-         children: (0, Tx.jsx)(fx.d, {
-           checked: Ex,
-           onChange: xx => {
- ... (5 more removed lines; see GitHub link above)
+       function op() {
+         return pp
+       }
+       pp.isRequired = pp;
+       var gp = {
+         array: pp,
+         bigint: pp,
+         bool: pp,
+         func: pp,
+         number: pp,
+         object: pp,
+         string: pp,
+         symbol: pp,
+         any: pp,
+         arrayOf: op,
+         element: pp,
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L104-L207` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L48-L49) · [Before (L104-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L104-L207)

```diff
-   7323: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Tx
-     });
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(6524),
-       Bx = Hx(1391),
-       ox = Hx(1475),
-       fx = Hx(1482);
-     const cx = [...vx.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function Tx(xx) {
-       const {
-         disabled: Ex,
-         hideWrapper: Hx
- ... (88 more removed lines; see GitHub link above)
+   7600: (pp, op, gp) => {
+     pp.exports = gp(7603)()
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L209-L252` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L51-L52) · [Before (L209-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L209-L252)

```diff
-   7344: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => cx
-     });
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(1391),
-       Bx = Hx(1700),
-       ox = Hx(1482);
- 
-     function fx(xx) {
-       let {
-         textKey: Ex,
-         allowed: Hx
-       } = xx;
-       const {
- ... (28 more removed lines; see GitHub link above)
+   7610: pp => {
+     pp.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L254` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L54) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L254)

```diff
-   7335: (xx, Ex, Hx) => {
+   37602: (pp, op, gp) => {
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L256-L257` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L56-L57) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L256-L257)

```diff
-       c: () => ux,
-       g: () => ax
+       b: () => bp,
+       d: () => qp
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L259-L303` → after: `L59-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L59-L67) · [Before (L259-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L259-L303)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(89),
-       ox = Hx(3728),
-       fx = Hx(1391),
-       cx = Hx(7306),
-       Tx = Hx(1700),
-       px = Hx(1667),
-       hx = Hx(1772),
-       Px = Hx(6476),
-       Zx = Hx(7344),
-       jx = Hx(1482);
- 
-     function Yx(xx) {
-       return (0, Bx.createPortal)((0, jx.jsx)(px.e, {
- ... (29 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(1840),
+       zp = gp(1521),
+       Op = gp(1962),
+       Dp = gp(6261),
+       ap = gp(7556),
+       Bp = gp(1607),
+       Ip = gp(1655),
+       lp = gp(1620);
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L307` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L71-L75) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L307)

```diff
-         onAnswer: Ex
+         loading: op,
+         schematics: gp,
+         onSchematicPicked: Zp,
+         selectedSchematicIdList: Tp = [],
+         disableAutoExport: ap
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L356-L361` → after: `L79-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L79-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L79-L88) · [Before (L356-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L356-L361)

```diff
-       } = (0, fx.J)(), [Ex, Hx] = (0, Kx.useState)(!1);
-       return (0, jx.jsxs)(jx.Fragment, {
-         children: [(0, jx.jsxs)(hx.ab, {
-           className: "PublishingPolicyLink",
-           onClick: () => {
-             Hx(!0)
+       } = (0, zp.D)();
+       return (0, lp.jsxs)("div", {
+         className: "SchematicList",
+         children: [op && (0, lp.jsx)(Op.d, {}), !op && 0 === gp.length && (0, lp.jsx)("div", {
+           className: "NoSchematicsText",
+           children: Bp("worldBuilder:noSavedSchematic")
+         }), !op && gp.map((pp => (0, lp.jsx)(Dp.e, {
+           source: {
+             type: "schematic",
+             schematic: pp
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L363-L368` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L90-L93) · [Before (L363-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L363-L368)

```diff
-           children: [(0, jx.jsx)(Tx.c, {
-             name: "shield-halved"
-           }), " ", xx("worldBuilder:publishingPolicy")]
-         }), Ex && (0, jx.jsx)(Yx, {
-           close: () => {
-             Hx(!1)
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             Zp(pp)
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L370-L482` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L95-L102) · [Before (L370-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L370-L482)

```diff
-           body: (0, jx.jsx)(px.l, {
-             className: "PublishingPolicyPopup",
-             title: "worldBuilder:publishingPolicy",
-             children: (0, jx.jsx)(Gx, {})
-           })
-         })]
-       })
-     }
-   },
-   7298: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       g: () => ZE,
-       b: () => PE,
-       c: () => hE,
-       j: () => jE
-     });
- ... (97 more removed lines; see GitHub link above)
+           isSelected: Tp.includes(pp.schematicId),
+           hideCcu: !0,
+           hideFavourites: !0,
+           showPublishedChip: !0,
+           hideUnpublishedChip: !0,
+           disabled: pp.isAutoExported && ap,
+           disabledReason: "worldBuilder:autoExportDisabled"
+         }, pp.schematicId)))]
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L489-L492` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L108-L110) · [Before (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L489-L492)

```diff
-         schematicData: Kx,
-         updateSchematicData: rx,
-         publishFormEnabled: vx,
-         formEnabled: Bx
+         ownedSchematics: op,
+         currentWorldSchematicId: gp,
+         onClose: Tp
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L496-L650` → after: `L114-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L114-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L114-L136) · [Before (L496-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L496-L650)

```diff
-       } = (0, ox.J)(), cx = !vx, Tx = {
-         tpRequests: {
-           isEnabled: () => !Kx.disableTpRequests,
-           JQ: xx => rx("disableTpRequests", !xx)
-         },
-         spawnProtection: {
-           isEnabled: () => !Kx.disableSpawnProtection,
-           JQ: xx => rx("disableSpawnProtection", !xx)
-         },
-         spawnReset: {
-           isEnabled: () => !!Kx.enableSpawnReset,
-           JQ: xx => rx("enableSpawnReset", xx)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!Kx.enableSmpMarketplace,
-           JQ: xx => rx("enableSmpMarketplace", xx)
- ... (139 more removed lines; see GitHub link above)
+       } = (0, zp.D)(), [Dp, jp] = (0, Zp.useState)(null);
+       return (0, lp.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === Dp && (0, lp.jsxs)(lp.Fragment, {
+           children: [(0, lp.jsx)(Ip.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: Op("worldBuilder:schematicList")
+           }), (0, lp.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, lp.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: Op("worldBuilder:clickSchematicForOptions")
+             }), (0, lp.jsx)(Bp.b, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L654-L663` → after: `L140-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L140-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L140-L148) · [Before (L654-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L654-L663)

```diff
-         }), (0, ax.jsx)(Rx, {
-           icon: "layer-group",
-           title: fx("worldBuilder:pluginsSection"),
-           disabled: !Bx,
-           children: (0, ax.jsx)(Gx.b, {
-             callbacks: Tx,
-             disabled: cx,
-             advancedMode: !0,
-             hideWrapper: !0
-           })
+         }), null !== Dp && (0, lp.jsx)(ap.l, {
+           schematic: Dp,
+           inSourceWorld: Dp.schematicId === gp,
+           onSchematicUpdate: pp => {
+             jp(pp)
+           },
+           onClose: () => {
+             jp(null), Tp()
+           }
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L723-L1895` → after: `L155-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L155-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L155-L167) · [Before (L723-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L723-L1895)

```diff
-         schematicId: Hx,
-         hasReadUploadPolicy: rx,
-         onPolicyValidationError: fx,
-         onThumbnailReady: cx
-       } = xx;
-       const {
-         t: hx
-       } = (0, ox.J)(), [Zx, jx] = (0, Kx.useState)(null), [Yx, Sx] = (0, Kx.useState)(""), [dx, Gx] = (0, Kx.useState)(""), [ux, Rx] = (0, Kx.useState)(!0), [tx, Ax] = (0, Kx.useState)(!1), bx = (0, Kx.useRef)(!1), [Qx, nx] = (0, Kx.useState)(null), [wx, Dx] = (0, Kx.useState)(!1 … [truncated]
-         getRootProps: Ix,
-         getInputProps: lx,
-         isDragActive: yx
-       } = (0, qx.d)({
-         accept: {
-           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
-         },
-         multiple: !1,
- ... (1157 more removed lines; see GitHub link above)
+         ownedSchematics: op,
+         currentWorldSchematicId: gp,
+         onClose: Zp
+       } = pp;
+       Tp.NotificationProvider.showCustomPopup({
+         body: pp => (0, lp.jsx)(jp, {
+           ownedSchematics: op,
+           currentWorldSchematicId: gp,
+           onClose: pp
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: Zp,
+         unlockPointerKey: "schematicListPopup"
```

#### 18. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1916` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L171) · [Before (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L1916)

```diff
-   7420: (xx, Ex, Hx) => {
+   7537: (pp, op, gp) => {
```

#### 19. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1920-L1960` → after: `L175-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L175-L183) · [Before (L1920-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L1920-L1960)

```diff
-     var Kx = Hx(76),
-       rx = Hx(136),
-       vx = Hx(742),
-       Bx = Hx(727),
-       ox = Hx(3728),
-       fx = Hx(1873),
-       cx = Hx(25),
-       Tx = Hx(2437),
-       px = Hx(1834),
-       hx = Hx(2837),
-       Px = Hx(1662),
-       Zx = Hx(2011),
-       jx = Hx(1326),
-       Yx = Hx(1845),
-       Sx = Hx(7347);
- 
- ... (25 more removed lines; see GitHub link above)
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1875),
+       Op = gp(1962),
+       Dp = gp(5043),
+       ap = gp(848),
+       Bp = gp(4986),
+       Ip = gp(6288),
+       lp = gp(1620);
```

#### 20. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1965-L2063` → after: `L187-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L187-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L187-L211) · [Before (L1965-L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L1965-L2063)

```diff
-         onNavigateAway: Gx,
-         inSourceWorld: ux = !1,
-         canManage: ax = !0,
-         presetGameCategory: Rx = null
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: tx
-       } = (0, jx.c)(), Ax = (0, Yx.useNavigatePreserveSearch)(), [bx, Qx] = (0, Kx.useState)({
-         ...xx,
-         gameCategory: null !== Rx && void 0 !== Rx ? Rx : xx.gameCategory
-       }), [nx, wx] = (0, Kx.useState)("Enter"), [Dx, Fx] = (0, Kx.useState)(void 0), [Xx, qx] = (0, Kx.useState)(!1), gx = (0, Kx.useRef)(dx(xx, xx.gamePublished)), Vx = (0, Kx.useRef)(void 0), Ix = "Enter" === nx, lx = null !== (Ex = null === (Hx = (0, Sx.c)(ax).eligibility) ||  … [truncated]
- 
-       function kx(xx, Ex) {
-         Qx((Hx => ({
-           ...Hx,
-           [xx]: Ex
- ... (83 more removed lines; see GitHub link above)
+         game: op
+       } = pp;
+       const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Zp = (0, Bp.f)(op, gp),
+         bp = (0, Dp.c)(Zp),
+         jp = void 0 !== bp.blurhash;
+       return (0, lp.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
+           loaderType: "Secondary"
+         }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
+           className: Tp()("SchematicImage", Ip.j, {
+             SchematicImageFadeIn: bp.fadeIn && !jp
+           }),
+           style: (0, Ip.f)(bp),
+           children: (0, lp.jsx)(Ip.c, {
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2066` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L214) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2066)

```diff
-   7393: (xx, Ex, Hx) => {
+   7631: (pp, op, gp) => {
```

#### 22. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2068` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L216) · [Before (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2068)

```diff
-       b: () => Yx
+       d: () => ip
```

#### 23. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2070-L2071` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L218-L219) · [Before (L2070-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2070-L2071)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
+     var Zp = gp(64),
+       Tp = gp(1396),
```

#### 24. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2073-L2082` → after: `L221-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L221-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L221-L230) · [Before (L2073-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2073-L2082)

```diff
-       Bx = Hx(7351),
-       ox = Hx(1781),
-       fx = Hx(1391),
-       cx = Hx(5616),
-       Tx = Hx(5740),
-       px = Hx(1700),
-       hx = Hx(5625),
-       Px = Hx(7398),
-       Zx = Hx(7402),
-       jx = Hx(1482);
+       Op = gp(7593),
+       Dp = gp(1962),
+       ap = gp(1521),
+       Bp = gp(5936),
+       Ip = gp(6059),
+       lp = gp(1875),
+       bp = gp(5942),
+       jp = gp(7634),
+       qp = gp(7642),
+       Cp = gp(1620);
```

#### 25. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2094` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L242) · [Before (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2094)

```diff
-       } = (0, fx.J)(), [ux, ax] = (0, Kx.useState)(!1), [Rx, tx] = (0, Kx.useState)(null), [Ax, bx] = (0, Kx.useState)(null), Qx = (0, Kx.useRef)(null);
+       } = (0, ap.D)(), [Vp, vp] = (0, Zp.useState)(!1), [Sp, Rp] = (0, Zp.useState)(null), [Fp, Ap] = (0, Zp.useState)(null), yp = (0, Zp.useRef)(null);
```

#### 26. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2099` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L247) · [Before (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2099)

```diff
-           if ("customGame" === dx && (0, Tx.i)(Ex)) return void tx(Gx(Tx.e));
+           if ("customGame" === rp && (0, Ip.h)(op)) return void Rp(dp(Ip.c));
```

#### 27. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2110` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L258) · [Before (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2110)

```diff
-               Kx && Promise.all([Hx.e(274), Hx.e(273)]).then((() => Hx(37702))).then((Hx => {
+               Zp && Promise.all([gp.e(287), gp.e(286)]).then((() => gp(38626))).then((gp => {
```

#### 28. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2125-L2127` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L273-L275) · [Before (L2125-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2125-L2127)

```diff
-           if (Ex instanceof hx.c) {
-             const xx = "customTexturePack:invalidPack" !== Ex.translationKey || (0, Zx.i)() ? Ex.translationKey : "customTexturePack:invalidPackZip";
-             tx((0, Px.h)(Gx, xx, Ex.params))
+           if (op instanceof bp.d) {
+             const pp = "customTexturePack:invalidPack" !== op.translationKey || (0, qp.d)() ? op.translationKey : "customTexturePack:invalidPackZip";
+             Rp((0, jp.m)(dp, pp, op.params))
```

#### 29. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2178` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L326) · [Before (L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2178)

```diff
-               children: (0, jx.jsx)(px.c, {
+               children: (0, Cp.jsx)(lp.e, {
```

#### 30. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2188` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L336) · [Before (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2188)

```diff
-               children: (0, jx.jsx)(px.c, {
+               children: (0, Cp.jsx)(lp.e, {
```

#### 31. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2193` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L341) · [Before (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2193)

```diff
-               children: Gx((0, Zx.i)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               children: dp((0, qp.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 32. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2195` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L343) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2195)

```diff
-           }), !ux && (0, jx.jsx)(Zx.e, {
+           }), !Vp && (0, Cp.jsx)(qp.b, {
```

#### 33. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2206` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L354) · [Before (L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2206)

```diff
-   7402: (xx, Ex, Hx) => {
+   7642: (pp, op, gp) => {
```

#### 34. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2208-L2209` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L356-L357) · [Before (L2208-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2208-L2209)

```diff
-       e: () => Tx,
-       i: () => cx
+       b: () => Ip,
+       d: () => Bp
```

#### 35. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2211-L2216` → after: `L359-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L359-L364) · [Before (L2211-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2211-L2216)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1772),
-       vx = Hx(1391),
-       Bx = Hx(113),
-       ox = Hx(5569),
-       fx = Hx(1482);
+     var Zp = gp(64),
+       Tp = gp(1954),
+       zp = gp(1521),
+       Op = gp(106),
+       Dp = gp(5889),
+       ap = gp(1620);
```

#### 36. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2230` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L378) · [Before (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2230)

```diff
-       } = (0, vx.J)(), px = (0, Kx.useRef)(null);
+       } = (0, zp.D)(), lp = (0, Zp.useRef)(null);
```

#### 37. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2243` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L391) · [Before (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2243)

```diff
-         }), cx() && (0, fx.jsx)(rx.f, {
+         }), Bp() && (0, ap.jsx)(Tp.d, {
```

#### 38. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2247` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L395) · [Before (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2247)

```diff
-         }), (0, fx.jsx)(rx.f, {
+         }), (0, ap.jsx)(Tp.d, {
```

#### 39. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2250` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L398) · [Before (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2250)

```diff
-             (0, ox.e)(px.current)
+             (0, Dp.f)(lp.current)
```

#### 40. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2257` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L405) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2257)

```diff
-   7387: (xx, Ex, Hx) => {
+   7625: (pp, op, gp) => {
```

#### 41. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2260` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L408) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2260)

```diff
-       g: () => Yx
+       f: () => ip
```

#### 42. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2262-L2265` → after: `L410-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L410-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L410-L413) · [Before (L2262-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2262-L2265)

```diff
-     var Kx = Hx(5616),
-       rx = Hx(2801),
-       vx = Hx(76),
-       Bx = Hx(1311),
+     var Zp = gp(5936),
+       Tp = gp(2994),
+       zp = gp(64),
+       Op = gp(1396),
```

#### 43. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2267-L2273` → after: `L415-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L415-L421) · [Before (L2267-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2267-L2273)

```diff
-       fx = Hx(1475),
-       cx = Hx(1781),
-       Tx = Hx(5607),
-       px = Hx(1662),
-       hx = Hx(7393),
-       Px = Hx(7407),
-       Zx = Hx(1482);
+       ap = gp(1607),
+       Bp = gp(1962),
+       Ip = gp(5932),
+       lp = gp(1840),
+       bp = gp(7631),
+       jp = gp(7646),
+       qp = gp(1620);
```

#### 44. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2280-L2282` → after: `L428-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L428-L430) · [Before (L2280-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2280-L2282)

```diff
-         Tx.d.setFromJson(xx, "player");
-         const Hx = Tx.d.saveTexturePack(),
-           Kx = Tx.d.toJson();
+         Ip.c.setFromJson(pp, "player");
+         const gp = Ip.c.saveTexturePack(),
+           Zp = Ip.c.toJson();
```

#### 45. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2284` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L432) · [Before (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2284)

```diff
-           xx && (0, Px.c)(Kx)
+           pp && (0, jp.b)(Zp)
```

#### 46. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2288-L2289` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L436-L437) · [Before (L2288-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2288-L2289)

```diff
-         if (Tx.d.getId() !== xx.metaData.id) {
-           if (Tx.d.getId() === rx.l.CUSTOM && Tx.d.getFromFolderName()) {
+         if (Ip.c.getId() !== pp.metaData.id) {
+           if (Ip.c.getId() === Tp.o.CUSTOM && Ip.c.getFromFolderName()) {
```

#### 47. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2304-L2305` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L452-L453) · [Before (L2304-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2304-L2305)

```diff
-       const ox = Kx.c,
-         fx = [ox, ...Object.values(rx.l).filter((xx => xx !== ox))];
+       const Dp = Zp.b,
+         ap = [Dp, ...Object.values(Tp.o).filter((pp => pp !== Dp))];
```

#### 48. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2313` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L461) · [Before (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2313)

```diff
-               isSelected: xx === Tx.d.getId(),
+               isSelected: pp === Ip.c.getId(),
```

#### 49. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2316-L2317` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L464-L465) · [Before (L2316-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2316-L2317)

```diff
-           }), Tx.d.getId() === rx.l.CUSTOM && (0, Zx.jsx)(hx.b, {
-             folderName: null !== (xx = Tx.d.getFromFolderName()) && void 0 !== xx ? xx : null,
+           }), Ip.c.getId() === Tp.o.CUSTOM && (0, qp.jsx)(bp.d, {
+             folderName: null !== (pp = Ip.c.getFromFolderName()) && void 0 !== pp ? pp : null,
```

#### 50. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2336` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L484) · [Before (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2336)

```diff
-         (0, Kx.m)(Ex).then((xx => {
+         (0, Zp.l)(op).then((pp => {
```

#### 51. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2338` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L486) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2338)

```diff
-           xx && (ux.current = xx, hx(!1), jx(ux.current.metaData.name), Sx(ux.current.metaData.author), Gx(null !== (Ex = ux.current.metaData.previewImage) && void 0 !== Ex ? Ex : ""))
+           pp && (Vp.current = pp, bp(!1), Cp(Vp.current.metaData.name), Up(Vp.current.metaData.author), dp(null !== (op = Vp.current.metaData.previewImage) && void 0 !== op ? op : ""))
```

#### 52. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2340` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L488) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2340)

```diff
-           console.warn(`Failed to fetch texture pack ${Ex}`, xx)
+           console.warn(`Failed to fetch texture pack ${op}`, pp)
```

#### 53. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2348` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L496) · [Before (L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2348)

```diff
-           Custom: Ex === rx.l.CUSTOM,
+           Custom: op === Tp.o.CUSTOM,
```

#### 54. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2357` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L505) · [Before (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2357)

```diff
-             backgroundImage: dx ? `url(${dx})` : void 0
+             backgroundImage: rp ? `url(${rp})` : void 0
```

#### 55. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2372` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L520) · [Before (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2372)

```diff
-   7398: (xx, Ex, Hx) => {
+   7634: (pp, op, gp) => {
```

#### 56. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2374-L2376` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L522-L524) · [Before (L2374-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2374-L2376)

```diff
-       c: () => ox,
-       d: () => Bx,
-       h: () => vx
+       e: () => Dp,
+       i: () => Op,
+       m: () => zp
```

#### 57. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2378` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L526) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2378)

```diff
-     var Kx = Hx(5312);
+     var Zp = gp(5607);
```

#### 58. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2384` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L532) · [Before (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2384)

```diff
-       for (const rx in Hx) Kx[rx] = `\0${rx}\0`;
+       for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
```

#### 59. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2389` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L537) · [Before (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2389)

```diff
-       return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
+       return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
```

#### 60. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2423` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L571) · [Before (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2423)

```diff
-         Hx.set(xx, [...null !== (Kx = Hx.get(xx)) && void 0 !== Kx ? Kx : [], rx])
+         gp.set(pp, [...null !== (Zp = gp.get(pp)) && void 0 !== Zp ? Zp : [], Tp])
```

#### 61. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2428` → after: `L576-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L576-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L576-L1089) · [Before (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2428)

```diff
-   7411: (xx, Ex, Hx) => {
+   54967: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       runClientGameMessage: () => wp
+     });
+     var Zp = gp(3384),
+       Tp = gp(792),
+       zp = gp(3415),
+       Op = gp(1817),
+       Dp = gp(37602),
+       ap = gp(7593),
+       Bp = gp(1396),
+       Ip = gp.n(Bp),
+       lp = gp(64),
+       bp = gp(1840),
+       jp = gp(1954),
+       qp = gp(441),
+ ... (498 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2440-L2443` → after: `L1101-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1101-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L1101-L1104) · [Before (L2440-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2440-L2443)

```diff
-         textureOverrides: null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {},
-         modelOverrides: null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {},
-         skyBoxes: null !== (Kx = xx.skyBoxes) && void 0 !== Kx ? Kx : {},
-         customCss: null !== (rx = xx.customCss) && void 0 !== rx ? rx : {
+         textureOverrides: null !== (op = pp.textureOverrides) && void 0 !== op ? op : {},
+         modelOverrides: null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {},
+         skyBoxes: null !== (Zp = pp.skyBoxes) && void 0 !== Zp ? Zp : {},
+         customCss: null !== (Tp = pp.customCss) && void 0 !== Tp ? Tp : {
```

#### 63. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2447` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L1108) · [Before (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2447)

```diff
-         animations: null !== (vx = xx.animations) && void 0 !== vx ? vx : {}
+         animations: null !== (zp = pp.animations) && void 0 !== zp ? zp : {}
```

#### 64. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2460-L2461` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L1121-L1122) · [Before (L2460-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2460-L2461)

```diff
-       e: () => rx,
-       g: () => Kx
+       b: () => Tp,
+       c: () => Zp
```

#### 65. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2464` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L1125) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2464)

```diff
-   7407: (xx, Ex, Hx) => {
+   7646: (pp, op, gp) => {
```

#### 66. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2466-L2467` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L1127-L1128) · [Before (L2466-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2466-L2467)

```diff
-       c: () => Bx,
-       g: () => ox
+       b: () => Op,
+       e: () => Dp
```

#### 67. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2469-L2470` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L1130-L1131) · [Before (L2469-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2469-L2470)

```diff
-     var Kx = Hx(2801),
-       rx = Hx(7411);
+     var Zp = gp(2994),
+       Tp = gp(7649);
```

#### 68. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2475` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L1136) · [Before (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2475)

```diff
-         pack: xx.metaData.id === Kx.b ? null : xx
+         pack: pp.metaData.id === Zp.e ? null : pp
```

#### 69. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2480` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L1141) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2480)

```diff
-       return !(null === vx || !(0, rx.g)(vx.pack, xx)) && (vx = null, !0)
+       return !(null === zp || !(0, Tp.c)(zp.pack, pp)) && (zp = null, !0)
```

#### 70. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2482-L2483` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/137.js#L1143) · [Before (L2482-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/137.js#L2482-L2483)

```diff
-   },
-   7314: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138, 267];
+ export const ids = [138];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L14909` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L4) · [Before (L4-L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L4-L14909)

```diff
-   37323: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       EverythingMenu: () => LP
-     });
-     var Kx = Hx(76),
-       rx = Hx(89),
-       vx = Hx(1311),
-       Bx = Hx.n(vx),
-       ox = Hx(1700),
-       fx = Hx(1391),
-       cx = Hx(2633),
-       Tx = Hx(1772),
-       px = Hx(1319),
-       hx = Hx(1482);
- 
-     function Px(xx) {
- ... (14890 more removed lines; see GitHub link above)
+   38531: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L14912-L14913` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L7-L9) · [Before (L14912-L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L14912-L14913)

```diff
-       f: () => Bx,
-       i: () => vx
+       g: () => cp,
+       j: () => wp,
+       l: () => Gp
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L14915-L14959` → after: `L11-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L11-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L11-L37) · [Before (L14915-L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L14915-L14959)

```diff
-     var Kx = Hx(76);
-     const rx = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(xx) {
-         var Ex;
-         return null !== (Ex = this.inFlight.get(xx)) && void 0 !== Ex ? Ex : 0
-       }
-       setInFlight(xx, Ex) {
-         this.getInFlight(xx) !== Ex && (this.inFlight.set(xx, Ex), this.notify())
-       }
-       subscribe(xx) {
-         return this.listeners.add(xx), () => {
-           this.listeners.delete(xx)
-         }
- ... (29 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(432),
+       zp = gp(4239),
+       Op = gp(1607),
+       Dp = gp(1954),
+       ap = gp(1875),
+       Bp = gp(1521),
+       Ip = gp(18),
+       lp = gp(1415),
+       bp = gp(38536),
+       jp = gp(38543),
+       qp = gp(38577);
+     const Cp = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+ 
+     function ip(pp, op) {
+       const gp = 0 === pp.kills ? null : op(1 === pp.kills && pp.finalKill ? "postMatch:potgFinalKill" : Cp[Math.min(pp.kills, Cp.length - 1)]);
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L14965-L14980` → after: `L53-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L53-L58) · [Before (L14965-L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L14965-L14980)

```diff
-         if (Hx) return rx.addLanding(xx, Ex.current)
-       }), [xx, Ex, Hx])
-     }
-   },
-   37451: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => vx,
-       h: () => Bx,
-       i: () => fx,
-       l: () => cx,
-       p: () => ox
-     });
-     var Kx = Hx(113),
-       rx = Hx(2199);
-     const vx = ".bloxdreplay",
-       Bx = "application/octet-stream";
+         const gp = pp.current;
+         if (!op || null === gp) return;
+         const Zp = new ResizeObserver((() => {
+           Op()
+         }));
+         let Tp = [];
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L14982-L14984` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L60-L62) · [Before (L14982-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L14982-L14984)

```diff
-     function ox() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${vx}`
-     }
+         function zp(pp) {
+           return pp.map((pp => document.querySelector(pp))).filter((pp => null !== pp))
+         }
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L14986-L14987` → after: `L64-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L64-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L64-L104) · [Before (L14986-L14987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L14986-L14987)

```diff
-     function fx() {
-       return !(0, Kx.isMobileApp)()
+         function Op() {
+           var pp;
+           const op = function() {
+               const pp = zp(Ap),
+                 op = [...pp, ...zp(yp)];
+               for (const gp of op) Tp.includes(gp) || Zp.observe(gp);
+               for (const gp of Tp) op.includes(gp) || Zp.unobserve(gp);
+               return Tp = op, pp
+             }(),
+             Op = gp.offsetParent;
+           if (gp.style.removeProperty(Rp), gp.removeAttribute(sp), null === Op) return;
+           const Dp = gp.getBoundingClientRect(),
+             ap = Op.getBoundingClientRect(),
+             Bp = function(pp, op, gp) {
+               const Zp = op.filter((op => op.height > 0 && op.left < pp.right && op.right > pp.left));
+               let Tp = pp.top,
+ ... (25 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L14991-L14994` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L112-L113) · [Before (L14991-L14994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L14991-L14994)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ox();
-       return (0, rx.c)(new Blob([xx], {
-         type: Bx
-       }), Ex), Ex
+       kp = pp;
+       for (const op of Mp) op()
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15013-L15014` → after: `L116-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L116-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L116-L134) · [Before (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15013-L15014)

```diff
-     function vx(xx) {
-       rx = xx
+     function Xp() {
+       const pp = Gp(),
+         op = function() {
+           const [pp, op] = (0, Zp.useState)(kp);
+           return (0, Zp.useEffect)((() => {
+             const pp = () => {
+               op(kp)
+             };
+             return Mp.add(pp), pp(), () => {
+               Mp.delete(pp)
+             }
+           }), []), pp
+         }(),
+         gp = (0, Up.i)(),
+         Tp = (0, bp.c)(),
+         {
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15018` → after: `L138-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L138-L142) · [Before (L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15018)

```diff
-       return rx
+       const {
+         isTouchScreen: pp,
+         menuStack: op
+       } = (0, Ip.m)(["isTouchScreen", "menuStack"]);
+       return !pp && (0, lp.j)(op) && !(0, lp.m)(op, Tp.t.SHOP) && !(0, lp.m)(op, Tp.t.WORLD_CODE)
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15020-L15140` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L144-L160) · [Before (L15020-L15140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15020-L15140)

```diff
-   },
-   11706: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx,
-       g: () => cx,
-       h: () => Tx,
-       l: () => fx
-     });
-     var Kx = Hx(30);
-     const rx = 1500,
-       vx = 1e3,
-       Bx = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
- ... (105 more removed lines; see GitHub link above)
+     const Wp = (0, Zp.memo)((function() {
+       const pp = Xp(),
+         op = mp(),
+         gp = null !== pp && !op,
+         Tp = (0, Zp.useRef)(null);
+       return Jp(Tp, gp), gp ? (0, Lp.jsx)("div", {
+         ref: Tp,
+         className: "MatchReplayCardStandalone",
+         children: (0, Lp.jsx)(wp, {
+           offer: pp,
+           escHint: !0,
+           close: () => {
+             np(pp.key)
+           }
+         })
+       }) : null
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15142-L15143` → after: `L162-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L162-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L162-L176) · [Before (L15142-L15143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15142-L15143)

```diff
-     function fx(xx) {
-       return xx instanceof Error && ox.has(xx.message) ? xx.message : void 0
+     function cp() {
+       const pp = Xp(),
+         op = mp(),
+         {
+           crosshairGameView: gp
+         } = (0, Ip.m)(["crosshairGameView"]);
+       return null === pp || !op || gp ? null : (0, Lp.jsx)("div", {
+         className: "MatchReplayMenuRow",
+         children: (0, Lp.jsx)(wp, {
+           offer: pp,
+           close: () => {
+             np(pp.key)
+           }
+         })
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15146-L15147` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L179-L181) · [Before (L15146-L15147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15146-L15147)

```diff
-     function cx(xx) {
-       Kx.l.ap("hideBottomMessage", xx.text)
+     function Gp() {
+       const pp = (0, zp.h)("matchReplay");
+       return null !== pp && (0, jp.c)(pp.key) ? null : pp
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15151-L15156` → after: `L185-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L185-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L185-L230) · [Before (L15151-L15156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15151-L15156)

```diff
-       var Ex;
-       const Hx = null !== (Ex = xx.timeoutMs) && void 0 !== Ex ? Ex : "Error" === xx.type ? rx : vx;
-       Kx.l.ap("showBottomMessage", {
-         message: xx.text,
-         timeoutLength: Hx,
-         type: xx.type
+       let {
+         offer: op,
+         close: gp,
+         escHint: Zp = !1
+       } = pp;
+       const {
+         t: Tp
+       } = (0, Bp.D)(), zp = (0, rp.h)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
+         isTouchScreen: lp
+       } = (0, Ip.m)(["isTouchScreen"]);
+       return (0, Lp.jsxs)(Op.b, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== op.play && (0, Lp.jsxs)("div", {
+           className: "MatchReplayCardText",
+ ... (30 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15160` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L234) · [Before (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15160)

```diff
-   37408: (xx, Ex, Hx) => {
+   38586: (pp, op, gp) => {
```

#### 16. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15162-L15163` → after: `L236-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L236-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L236-L240) · [Before (L15162-L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15162-L15163)

```diff
-       b: () => vx,
-       c: () => rx
+       d: () => qp,
+       g: () => Cp,
+       i: () => ap,
+       j: () => Ip,
+       l: () => jp
```

#### 17. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15165-L15169` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L242-L246) · [Before (L15165-L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15165-L15169)

```diff
-     var Kx = Hx(25);
- 
-     function rx(xx, Ex) {
-       return xx && !Ex
-     }
+     var Zp = gp(64),
+       Tp = gp(1670),
+       zp = gp(18);
+     let Op = !1;
+     const Dp = new Tp.b;
```

#### 18. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15172` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L249-L250) · [Before (L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15172)

```diff
-       return rx(Kx.d.get("isTouchScreen"), Kx.d.get("clientEscMenuOptions").touchActionButtons)
+       const [pp, op] = (0, Zp.useState)(Op);
+       return (0, Zp.useEffect)((() => (op(Op), Dp.add(op))), []), pp
```

#### 19. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15174-L15193` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L252) · [Before (L15174-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15174-L15193)

```diff
-   },
-   37534: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       A: () => Tx,
-       B: () => Sx,
-       c: () => vx,
-       f: () => rx,
-       h: () => ox,
-       i: () => px,
-       k: () => cx,
-       m: () => Bx,
-       o: () => Zx,
-       s: () => jx,
-       v: () => dx,
-       x: () => hx,
-       z: () => fx
- ... (4 more removed lines; see GitHub link above)
+     const Bp = 800;
```

#### 20. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15196-L15200` → after: `L255-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L255-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L255-L270) · [Before (L15196-L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15196-L15200)

```diff
-       if ("" !== xx) return {
-         "--team": (0, Kx.U)(xx),
-         "--teamText": (0, Kx.V)(xx)
-       }
-     }
+       return function(pp) {
+         const [op, gp] = (0, Zp.useState)((() => performance.now() >= pp));
+         return (0, Zp.useEffect)((() => {
+           const op = pp - performance.now();
+           if (op <= 0) return void gp(!0);
+           const Zp = window.setTimeout((() => {
+             gp(!0)
+           }), op);
+           return () => {
+             window.clearTimeout(Zp)
+           }
+         }), [pp]), op
+       }(pp + Bp)
+     }
+     let lp = 0,
+       bp = 0;
```

#### 21. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15203` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L273-L277) · [Before (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15203)

```diff
-       return `${(0,Kx.R)(xx)} Bed`
+       (0, Zp.useEffect)((() => {
+         if (pp) return ip(lp + 1, bp), () => {
+           ip(lp - 1, bp)
+         }
+       }), [pp])
```

#### 22. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15207-L15212` → after: `L281-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L281-L289) · [Before (L15207-L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15207-L15212)

```diff
-       const Ex = /^_?(\w+) Bed$/.exec(xx);
-       return Ex ? (0, Kx.J)(Ex[1]) : null
-     }
- 
-     function cx(xx, Ex) {
-       return xx(`${rx}team_${Ex}`)
+       (0, Zp.useEffect)((() => {
+         if (pp) return zp.b.set({
+           isChatFoldedByPostMatch: !0
+         }), () => {
+           zp.b.set({
+             isChatFoldedByPostMatch: !1
+           })
+         }
+       }), [pp])
```

#### 23. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15215-L15222` → after: `L292-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L292-L297) · [Before (L15215-L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15215-L15222)

```diff
-     function Tx(xx, Ex) {
-       return [...xx.filter((xx => {
-         let [Hx] = xx;
-         return Hx === Ex
-       })), ...xx.filter((xx => {
-         let [Hx] = xx;
-         return Hx !== Ex
-       }))]
+     function Cp(pp) {
+       (0, Zp.useEffect)((() => {
+         if (pp) return ip(lp, bp + 1), () => {
+           ip(lp, bp - 1)
+         }
+       }), [pp])
```

#### 24. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15226` → after: `L301-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L301-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L301-L307) · [Before (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15226)

```diff
-       return xx(`${rx}phase_${Ex}`)
+       lp = pp, bp = op, zp.b.set({
+         isUiHiddenByPostMatch: pp > 0
+       });
+       const gp = pp + op > 0;
+       gp !== Op && (Op = gp, Dp.forEach((pp => {
+         pp(gp)
+       })))
```

#### 25. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15229-L15241` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L316-L317) · [Before (L15229-L15241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15229-L15241)

```diff
-     function hx(xx) {
-       switch (xx) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "bedsGone":
-           return "Red Bed";
-         case "unfortifyBeds":
-           return null
-       }
+     function Tp() {
+       return (0, Zp.e)("Leave current game and play recording?")
```

#### 26. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15243` → after: `L319-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L319-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L319-L328) · [Before (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15243)

```diff
-     const Px = new Set(["armour", "damage", "generator"]);
+   },
+   38577: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => zp,
+       f: () => Dp,
+       i: () => Op
+     });
+     var Zp = gp(1840),
+       Tp = gp(11990);
+     const zp = "Failed to load recording";
```

#### 27. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15246-L15259` → after: `L331-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L331-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L331-L336) · [Before (L15246-L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15246-L15259)

```diff
-       return Px.has(Ex) ? xx(`${rx}upgrade_${Ex}`, {
-         level: (0, Kx.K)(Hx)
-       }) : xx("alarm" === Ex && Hx >= 2 ? `${rx}upgrade_recallAlarm` : `${rx}upgrade_${Ex}`)
-     }
- 
-     function jx(xx) {
-       return xx.chest ? null : vx.map((Ex => {
-         let Hx = 0;
-         for (const rx of xx.player) {
-           var Kx;
-           if ((null === rx || void 0 === rx ? void 0 : rx.name) === Ex) Hx += null !== (Kx = rx.amount) && void 0 !== Kx ? Kx : 1
-         }
-         return Hx
-       })).join(",")
+       var zp;
+       console.error(op), Zp.NotificationProvider.showAlertPopup({
+         title: pp,
+         subtitle: null !== (zp = (0, Tp.k)(op)) && void 0 !== zp ? zp : gp,
+         confirmText: "OK"
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15263-L15287` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L340) · [Before (L15263-L15287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15263-L15287)

```diff
-       return xx.split(",").map(Number)
-     }
- 
-     function Sx(xx, Ex) {
-       const Hx = null === Ex ? void 0 : Yx(Ex);
-       return Object.fromEntries(vx.map(((Ex, Kx) => {
-         var rx;
-         const vx = xx[Ex],
-           Bx = null !== (rx = null === vx || void 0 === vx ? void 0 : vx.amount) && void 0 !== rx ? rx : 0,
-           ox = null === vx || void 0 === vx ? void 0 : vx.inventoryAmount;
-         return [Ex, Hx && void 0 !== ox ? Math.max(0, Bx + Hx[Kx] - ox) : Bx]
-       })))
-     }
- 
-     function dx(xx, Ex) {
-       const Hx = Yx(Ex);
- ... (9 more removed lines; see GitHub link above)
+       Op(zp, pp, Tp.c.cantOpen.text)
```

#### 29. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15293` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L343) · [Before (L15293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15293)

```diff
-   37337: (xx, Ex, Hx) => {
+   38547: (pp, op, gp) => {
```

#### 30. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15296-L15298` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L347) · [Before (L15296-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15296-L15298)

```diff
-       i: () => cx,
-       l: () => jx,
-       m: () => Zx
+       g: () => jp
```

#### 31. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15300-L15313` → after: `L349-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L349-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L349-L445) · [Before (L15300-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15300-L15313)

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
- 
-     function cx(xx) {
-       return fx[xx]
+     var Zp = gp(64),
+       Tp = gp(2611),
+       zp = gp(38556),
+       Op = gp(441);
+     const Dp = "Someone";
+     class ap {
+       constructor(pp, op) {
+         this.found = pp, this.scope = op, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = pp.me, this.myTeam = null === pp.me ? void 0 : pp.teams.get(pp.me), this.subject = pp.ownRecording || "me" === op ? pp.me : null
+       }
+       shows(pp) {
+         const {
+           me: op,
+           myTeam: gp
+         } = this, Zp = "me" === this.scope;
+         switch (pp.kind) {
+           case "kill":
+ ... (81 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15316-L15317` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L579-L580) · [Before (L15316-L15317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15316-L15317)

```diff
-     function Tx(xx) {
-       return (0, ox.c)(xx) ? "outdated" : xx instanceof Kx.c ? 429 === xx.httpCode ? "busy" : "server" : "offline"
+     function lp(pp, op) {
+       return Ip.open(pp, (() => (0, zp.d)().open(pp, op)))
```

#### 33. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15321-L15326` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L584) · [Before (L15321-L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15321-L15326)

```diff
-       return (0, Bx.postJsonWithMetricsCookiesAndJsonResponse)(`${vx.clientSideServerUrls.indexUrl}${Ex}`, Hx, {
-         retries: 3
-       }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", Ex, xx), {
-         outcome: "failed",
-         failure: Tx(xx)
-       })))
+       Ip.noteCrop(pp, op, gp)
```

#### 34. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15330` → after: `L588-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L588-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L588-L627) · [Before (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15330)

```diff
-       return "outcome" in xx && "failed" === xx.outcome
+       const [, op] = (0, Zp.useReducer)((pp => pp + 1), 0);
+       (0, Zp.useEffect)((() => (op(), Ip.subscribe(op))), []), (0, Zp.useEffect)((() => {
+         Ip.noteReplayId(pp)
+       }), [pp]);
+       const gp = Ip.momentsFor(pp),
+         Tp = Ip.openedMarkFor(pp),
+         zp = Ip.scopeFor(pp),
+         Op = null === gp || null === gp.me ? "all" : null !== zp && void 0 !== zp ? zp : gp.ownRecording ? "me" : "all",
+         Bp = (0, Zp.useMemo)((() => null === gp ? [] : function(pp, op) {
+           const gp = new ap(pp, null === pp.me ? "all" : op);
+           return pp.moments.filter((pp => gp.shows(pp))).map((pp => gp.marker(pp)))
+         }(gp, Op)), [gp, Op]),
+         lp = (0, Zp.useCallback)((op => {
+           null !== pp && Ip.chooseScope(pp, op)
+         }), [pp]);
+       return (0, Zp.useMemo)((() => {
+ ... (24 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15334-L15337` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L649) · [Before (L15334-L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15334-L15337)

```diff
-       return console.error("Error when trying to get with new name from DB", xx), {
-         outcome: "refused",
-         message: xx
-       }
+       return jp.has(pp)
```

#### 36. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15340-L15344` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L652) · [Before (L15340-L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15340-L15344)

```diff
-       const Ex = await px(xx, "/index/name/random", {});
-       return hx(Ex) ? Ex : "err" in Ex ? Px(Ex.err) : (xx.setPlayerName(Ex.name), {
-         outcome: "changed",
-         name: Ex.name
-       })
+       await dp(await (0, zp.e)(pp))
```

#### 37. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15347-L15355` → after: `L655-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L655-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L655-L687) · [Before (L15347-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15347-L15355)

```diff
-       const Hx = await px(xx, "/index/name/update", {
-         name: Ex
-       });
-       return hx(Hx) ? Hx : "err" in Hx ? Px(Hx.err) : Hx.nameExists ? {
-         outcome: "taken"
-       } : (xx.setPlayerName(Ex), {
-         outcome: "changed",
-         name: Ex
-       })
+       if (!bp && Up(pp)) {
+         bp = !0;
+         try {
+           if (!await (0, Bp.d)() || !Up(pp)) return;
+           const Zp = await (0, zp.e)(pp).catch((op => {
+             var gp;
+             op instanceof Error && op.message === Op.c.matchNotKept.text && (jp.add(pp), (null === (gp = Tp.d.values.matchReplay) || void 0 === gp ? void 0 : gp.key) === pp && Tp.d.apply({
+               matchReplay: null
+             }));
+             throw op
+           }));
+           if (!Up(pp)) return;
+           (0, lp.j)();
+           const {
+             pathname: Dp,
+             search: ap
+ ... (17 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15358-L15362` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L690-L692) · [Before (L15358-L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15358-L15362)

```diff
-     function Yx(xx, Ex) {
-       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const Kx = 1 === Ex ? 1 : 10 ** (Ex - 1),
-         vx = String(Kx + Math.floor(Hx() * (10 ** Ex - Kx)));
-       return `${xx.slice(0,rx.g-Ex)}${vx}`
+     function Up(pp) {
+       var op;
+       return (null === (op = Tp.d.values.matchReplay) || void 0 === op ? void 0 : op.key) === pp && rp() && !(0, Dp.h)()
```

#### 39. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15364-L15375` → after: `L694-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L694-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L694-L703) · [Before (L15364-L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15364-L15375)

```diff
-     const Sx = [1, 2, 3, 4];
-     async function dx(xx, Ex) {
-       const Hx = await jx(xx, Ex);
-       if ("taken" !== Hx.outcome) return Hx;
-       for (const Kx of Sx) {
-         const Hx = Yx(Ex, Kx),
-           rx = await jx(xx, Hx);
-         if ("taken" !== rx.outcome) return rx
-       }
-       return {
-         outcome: "taken"
-       }
+ 
+     function rp() {
+       const {
+         websocketUrl: pp,
+         replay: op
+       } = Zp.gameBridge.latest("connectedGame");
+       return null !== pp && !op
+     }
+     async function dp(pp) {
+       (0, Dp.k)(!0), await (0, ap.e)(pp.bytes, pp.source), Zp.gameBridge.send("setReplayPlaying", !0)
```

#### 40. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15378` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L706) · [Before (L15378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15378)

```diff
-   37397: (xx, Ex, Hx) => {
+   7537: (pp, op, gp) => {
```

#### 41. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15380-L15382` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L708) · [Before (L15380-L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15380-L15382)

```diff
-       e: () => ox,
-       g: () => vx,
-       k: () => Bx
+       e: () => bp
```

#### 42. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15384-L15391` → after: `L710-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L710-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L710-L718) · [Before (L15384-L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15384-L15391)

```diff
-     var Kx = Hx(37376);
-     let rx = null;
- 
-     function vx(xx) {
-       rx = null === xx ? null : {
-         ...xx
-       }
-     }
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1875),
+       Op = gp(1962),
+       Dp = gp(5043),
+       ap = gp(848),
+       Bp = gp(4986),
+       Ip = gp(6288),
+       lp = gp(1620);
```

#### 43. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15394-L15397` → after: `L721-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L721-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L721-L746) · [Before (L15394-L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15394-L15397)

```diff
-       return null === rx ? xx : {
-         horizontal: Math.min(xx.horizontal, rx.horizontal),
-         vertical: Math.min(xx.vertical, rx.vertical)
-       }
+       let {
+         game: op
+       } = pp;
+       const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Zp = (0, Bp.f)(op, gp),
+         bp = (0, Dp.c)(Zp),
+         jp = void 0 !== bp.blurhash;
+       return (0, lp.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
+           loaderType: "Secondary"
+         }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
+           className: Tp()("SchematicImage", Ip.j, {
+             SchematicImageFadeIn: bp.fadeIn && !jp
+           }),
+           style: (0, Ip.f)(bp),
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15401-L15402` → after: `L757-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L757-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L757-L765) · [Before (L15401-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15401-L15402)

```diff
-       const [Ex, Hx] = (0, Kx.d)(xx);
-       return null === rx ? [Ex, Hx] : [Math.max(xx[0], Math.min(Ex, rx.horizontal)), Math.max(xx[1], Math.min(Hx, rx.vertical))]
+       let {
+         children: op,
+         showing: gp,
+         globallyUniqueKey: zp,
+         alwaysMountChildren: Op = !1,
+         doGameplayStartStopOnShow: Dp = !0,
+         keepsMovement: ap = !1
+       } = pp;
+       return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
```

#### 45. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15405` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L768) · [Before (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15405)

```diff
-   37395: (xx, Ex, Hx) => {
+   38592: (pp, op, gp) => {
```

#### 46. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15408` → after: `L774-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L774-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L774-L782) · [Before (L15408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15408)

```diff
-       h: () => fx
+       e: () => Up,
+       i: () => Cp,
+       j: () => ip,
+       n: () => ap,
+       o: () => Bp,
+       q: () => Ip,
+       u: () => lp,
+       y: () => dp,
+       z: () => Vp
```

#### 47. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15410-L15412` → after: `L784-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L784-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L784-L819) · [Before (L15410-L15412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15410-L15412)

```diff
-     var Kx = Hx(25);
-     const rx = 24,
-       vx = "farNametags",
+     var Zp = gp(64),
+       Tp = gp(4870),
+       zp = gp(4344),
+       Op = gp(20),
+       Dp = gp(6386);
+     const ap = 8,
+       Bp = "InGameHeaderContainer",
+       Ip = "TopRightElements",
+       lp = "TopRightAlerts";
+ 
+     function bp(pp) {
+       const [op] = (0, Tp.c)(), [gp, zp] = (0, Zp.useState)(!1);
+       return (0, Zp.useLayoutEffect)((() => {
+         if (!pp) return;
+         const op = document.querySelector(`.${Bp}`),
+           gp = document.querySelector(`.${Ip}`),
+ ... (20 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15415-L15417` → after: `L822-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L822-L825) · [Before (L15415-L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15415-L15417)

```diff
-     function ox() {
-       var xx;
-       return null === (xx = Kx.d.get("showDistantNametags")) || void 0 === xx || xx
+     function dp(pp, op, gp) {
+       for (const Zp of gp) op.includes(Zp) || pp.observe(Zp);
+       for (const Zp of op) gp.includes(Zp) || pp.unobserve(Zp);
+       return gp
```

#### 49. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15431` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L829) · [Before (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15431)

```diff
-       return Bx(xx, Ex)
+       return Sp(pp).some((pp => Rp(pp, op)))
```

#### 50. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15435` → after: `L833-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L833-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L833-L836) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15435)

```diff
-       return Bx(vx(xx), vx(Ex))
+       return Sp(pp).some((pp => {
+         var gp;
+         return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
+       }))
```

#### 51. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15439-L15449` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L840) · [Before (L15439-L15449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15439-L15449)

```diff
-       var Ex, Hx, Kx, rx, vx;
-       return {
-         textureOverrides: null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {},
-         modelOverrides: null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {},
-         skyBoxes: null !== (Kx = xx.skyBoxes) && void 0 !== Kx ? Kx : {},
-         customCss: null !== (rx = xx.customCss) && void 0 !== rx ? rx : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (vx = xx.animations) && void 0 !== vx ? vx : {}
-       }
+       return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
```

#### 52. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15453-L15458` → after: `L844-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L844-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L844-L846) · [Before (L15453-L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15453-L15458)

```diff
-       if (xx === Ex) return !0;
-       if ("object" !== typeof xx || "object" !== typeof Ex || null === xx || null === Ex || Array.isArray(xx) !== Array.isArray(Ex)) return !1;
-       const Hx = xx,
-         Kx = Ex,
-         rx = Object.keys(Hx);
-       return rx.length === Object.keys(Kx).length && rx.every((xx => Object.prototype.hasOwnProperty.call(Kx, xx) && Bx(Hx[xx], Kx[xx])))
+       const gp = pp.getBoundingClientRect(),
+         Zp = new DOMMatrixReadOnly(getComputedStyle(pp).transform).m41;
+       return gp.width > 0 && op.left < gp.right - Zp + ap && op.right > gp.left - Zp - ap
```

#### 53. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15460-L15472` → after: `L848-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L848-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L848-L852) · [Before (L15460-L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15460-L15472)

```diff
-     Hx.d(Ex, {
-       e: () => rx,
-       g: () => Kx
-     })
-   },
-   7407: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx,
-       g: () => ox
-     });
-     var Kx = Hx(2801),
-       rx = Hx(7411);
-     let vx = null;
+     const Fp = {
+       top: null,
+       bottom: null,
+       belowToasts: null
+     };
```

#### 54. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15475-L15478` → after: `L855-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L855-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L855-L874) · [Before (L15475-L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15475-L15478)

```diff
-       vx = {
-         pack: xx.metaData.id === Kx.b ? null : xx
-       }
-     }
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp,
+         gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [Dp, Bp] = (0, Zp.useState)(Fp), Ip = (0, Zp.useRef)(null);
+       return (0, Zp.useLayoutEffect)((() => {
+         if (!pp) return;
+         const Zp = new ResizeObserver((() => {
+           Sp()
+         }));
+         Zp.observe(pp), op && op !== pp && Zp.observe(op);
+         let Dp = [],
+           bp = null;
+ 
+         function Up(pp, op, gp) {
+           Bp((Zp => Zp.top === pp && Zp.bottom === op && Zp.belowToasts === gp ? Zp : {
+             top: pp,
+ ... (4 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15480-L15481` → after: `L876-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L876-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L876-L917) · [Before (L15480-L15481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15480-L15481)

```diff
-     function ox(xx) {
-       return !(null === vx || !(0, rx.g)(vx.pack, xx)) && (vx = null, !0)
+         function vp(pp) {
+           var gp, Zp;
+           const Tp = null !== (gp = null === op || void 0 === op || null === (Zp = op.offsetParent) || void 0 === Zp ? void 0 : Zp.getBoundingClientRect().top) && void 0 !== gp ? gp : 0;
+           return Math.ceil(pp + ap / 2) - Math.round(Tp)
+         }
+ 
+         function Sp() {
+           var op;
+           const zp = pp.getBoundingClientRect(),
+             Op = Math.ceil(zp.bottom),
+             Bp = function() {
+               var pp, op;
+               const gp = qp.map((pp => document.querySelector(pp))).filter((pp => null !== pp));
+               bp = Tp ? document.querySelector(ip) : null;
+               const zp = null === (pp = bp) || void 0 === pp ? void 0 : pp.closest(Cp),
+                 Op = null === (op = bp) || void 0 === op ? void 0 : op.closest(`.${lp}`);
+ ... (26 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15484` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L920) · [Before (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15484)

```diff
-   37402: (xx, Ex, Hx) => {
+   11983: (pp, op, gp) => {
```

#### 57. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15486-L15488` → after: `L922-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L922-L925) · [Before (L15486-L15488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15486-L15488)

```diff
-       d: () => cx,
-       f: () => px,
-       g: () => Tx
+       e: () => Cp,
+       h: () => qp,
+       j: () => jp,
+       k: () => bp
```

#### 58. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15490-L15494` → after: `L927-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L927-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L927-L937) · [Before (L15490-L15494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15490-L15494)

```diff
-     var Kx = Hx(911),
-       rx = Hx(113),
-       vx = Hx(784),
-       Bx = Hx(1015);
-     const ox = new Set(["mali_bifrost"]);
+     const Zp = {
+       reason: "matchNotKept"
+     };
+     const Tp = "replays/m/",
+       zp = "A-Za-z0-9_",
+       Op = new RegExp(`^${Tp.replace(/\//g,"\\/")}\\d{8}\\/[${zp}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var Dp = gp(762),
+       ap = gp(2011),
+       Bp = gp(120),
+       Ip = gp(1446),
+       lp = gp(11990);
```

#### 59. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15497` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L940-L943) · [Before (L15497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15497)

```diff
-       return !1
+       const pp = Bp.currentUrl.getSearchParam(Bp.MATCH_REPLAY_PARAM);
+       return null === pp ? null : (Bp.currentUrl.removeSearchParam(Bp.MATCH_REPLAY_PARAM), function(pp) {
+         return "string" === typeof pp && Op.test(pp)
+       }(pp) ? pp : null)
```

#### 60. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15501-L15509` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L947) · [Before (L15501-L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15501-L15509)

```diff
-       if (Bx.f) return;
-       const xx = (0, rx.pageOperatingSystem)();
-       if ("android" !== xx && "windows" !== xx) return;
-       if ("windows" === xx) {
-         if ((0, Bx.d)("webgl_default")) return;
-         return xx => "qualcomm" === (0, rx.normaliseGpuVendor)((0, vx.c)(xx).vendor)
-       }
-       const Ex = (0, Kx.s)();
-       return null !== Ex && ox.has(Ex) ? (0, Bx.d)("bifrost_webgl2") ? void 0 : xx => (0, Kx.q)((0, vx.c)(xx).vendor, Ex) : (0, Bx.d)("webgl_default") ? void 0 : fx
+       return Bp.currentUrl.getSearchParam(Bp.MATCH_REPLAY_PARAM)
```

#### 61. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15512-L15515` → after: `L950-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L950-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L950-L954) · [Before (L15512-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15512-L15515)

```diff
-     function Tx(xx, Ex) {
-       if ("override" === xx) return () => !0;
-       const Hx = Ex();
-       return "setting" === xx && Hx === fx ? void 0 : Hx
+     function qp(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jp();
+       if (null === op) return pp;
+       const gp = new URL(pp, window.location.origin);
+       return gp.searchParams.set(Bp.MATCH_REPLAY_PARAM, op), gp.pathname + gp.search + gp.hash
```

#### 62. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15517` → after: `L956-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L956-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L956-L957) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15517)

```diff
-     async function px() {
+     async function Cp(pp) {
+       (0, lp.h)(lp.c.matchDownloading);
```

#### 63. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15519-L15526` → after: `L959-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L959-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L959-L964) · [Before (L15519-L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15519-L15526)

```diff
-         const xx = cx(),
-           Ex = navigator.gpu;
-         if (void 0 === xx || xx === fx || void 0 === Ex) return !1;
-         const Hx = await (0, vx.n)(Ex, {
-           seed: !1,
-           compatibility: xx
-         });
-         return "string" !== typeof Hx && Hx.compatibility && !(0, vx.f)(Hx.adapter)
+         return {
+           bytes: await ap.d.getMatchReplay(await Ip.userContextManager.getCurrentUserContext(), pp),
+           source: {
+             fileName: pp.slice(pp.lastIndexOf("/") + 1)
+           }
+         }
```

#### 64. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15528` → after: `L966-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L966-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L966-L971) · [Before (L15528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15528)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", xx), !1
+         const pp = gp instanceof Dp.b && 435 === gp.httpCode && ("object" === typeof(op = gp.responseBody) && null !== op && op.reason === Zp.reason) ? lp.c.matchNotKept : lp.c.matchDownloadFailed;
+         throw new Error(pp.text, {
+           cause: gp
+         })
+       } finally {
+         (0, lp.d)(lp.c.matchDownloading)
```

#### 65. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15532` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L976) · [Before (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15532)

```diff
-   37539: (xx, Ex, Hx) => {
+   38568: (pp, op, gp) => {
```

#### 66. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15535` → after: `L979-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L979-L980) · [Before (L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15535)

```diff
-       d: () => Bx
+       d: () => zp,
+       f: () => Tp
```

#### 67. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15537-L15762` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L982) · [Before (L15537-L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15537-L15762)

```diff
-     const Kx = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
-       suffix: "SQig"
-     }, {
-       threshold: 10n ** 168n,
-       suffix: "QiQig"
-     }, {
- ... (210 more removed lines; see GitHub link above)
+     let Zp = "/";
```

#### 68. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15765-L15777` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L985) · [Before (L15765-L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15765-L15777)

```diff
-       const Ex = Math.abs(xx),
-         Hx = xx < 0 ? "-" : "";
-       for (const {
-           threshold: Kx,
-           suffix: rx
-         }
-         of vx)
-         if (Ex >= Kx) {
-           const xx = Ex / Kx;
-           if (xx >= 1e3) return `${Hx}${Ex.toExponential(2).replace("e+","e")}`;
-           let vx;
-           return vx = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${Hx}${vx}${rx}`
-         } return `${Hx}${Ex}`
+       Zp = pp
```

#### 69. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15786-L15787` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L988-L989) · [Before (L15786-L15787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15786-L15787)

```diff
-     function rx(xx) {
-       return [Math.max(Kx.f.maxChunkHorizAddDistance, xx[0]), Math.max(Kx.f.maxChunkVertAddDistance, xx[1])]
+     function zp() {
+       return Zp
```

#### 70. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15789-L15870` → after: `L991-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L991-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L991-L1010) · [Before (L15789-L15870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15789-L15870)

```diff
-   },
-   37483: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => px,
-       f: () => Bx,
-       g: () => cx,
-       h: () => fx
-     });
-     var Kx = Hx(468);
-     const rx = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       vx = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
- ... (66 more removed lines; see GitHub link above)
+     let Op = !1;
+     async function Dp(pp, op) {
+       if (!Op) {
+         Op = !0;
+         try {
+           const [{
+             reloadBloxd: Zp
+           }, {
+             NotificationProvider: Tp
+           }] = await Promise.all([Promise.resolve().then((() => gp(2348))), Promise.resolve().then((() => gp(1840)))]);
+           if (!pp || !0 === await Tp.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               destructive: !0,
+               cancelText: "Cancel",
+ ... (4 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15872-L15979` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L1012) · [Before (L15872-L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15872-L15979)

```diff
-       };
- 
-     function Bx(xx) {
-       var Ex;
-       return null !== (Ex = vx[xx]) && void 0 !== Ex ? Ex : {
-         translationKey: ""
-       }
-     }
-     const ox = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
- ... (92 more removed lines; see GitHub link above)
+         Op = !1
```

#### 72. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15983-L16003` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L1016) · [Before (L15983-L16003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L15983-L16003)

```diff
-   37593: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Kx
-     });
-     const Kx = 10
-   },
-   37462: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Kx,
-       f: () => rx,
-       i: () => ox,
-       l: () => vx,
-       m: () => Bx
-     });
-     const Kx = 4194304,
-       rx = 16777216,
- ... (5 more removed lines; see GitHub link above)
+   38565: (pp, op, gp) => {
```

#### 73. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L16005-L16012` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L1018-L1019) · [Before (L16005-L16012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L16005-L16012)

```diff
-       e: () => vx,
-       h: () => fx,
-       i: () => rx,
-       l: () => ox,
-       p: () => Bx,
-       q: () => Tx,
-       u: () => cx,
-       y: () => px
+       d: () => zp,
+       e: () => Op
```

#### 74. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L16014-L16024` → after: `L1021-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1021-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L1021-L1028) · [Before (L16014-L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L16014-L16024)

```diff
-     var Kx = Hx(37462);
-     const rx = "/v1/part",
-       vx = "/v1/finish",
-       Bx = "/v1/release",
-       ox = "/v1/relay",
-       fx = Kx.e,
-       cx = 6e4,
-       Tx = 15e3;
- 
-     function px(xx) {
-       return Math.ceil(xx / 16384 * 1e3)
+     var Zp = gp(2611),
+       Tp = gp(1840);
+     async function zp(pp) {
+       return !0 === await Tp.NotificationProvider.showPromptPopup({
+         title: pp,
+         confirmText: "general:yes",
+         cancelText: "general:no"
+       }).getResult()
```

#### 75. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L16026-L16028` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/138.js#L1030-L1033) · [Before (L16026-L16028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/138.js#L16026-L16028)

```diff
-   },
-   37426: () => {},
-   37583: () => {}
+     async function Op(pp) {
+       return null === Zp.gameBridge.latest("connectedGame").websocketUrl || zp(pp)
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (173 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [87, 139];
+ export const ids = [139];
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L4)

```diff
-   40944: (xx, Ex, Hx) => {
+   41491: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L7-L101` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L7) · [Before (L7-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L7-L101)

```diff
-       e: () => jx,
-       i: () => Zx,
-       m: () => px,
-       q: () => Px
-     });
-     var Kx = Hx(76),
-       rx = Hx(89),
-       vx = Hx(3806),
-       Bx = Hx(40556),
-       ox = Hx(11517),
-       fx = Hx(2437),
-       cx = Hx(11540),
-       Tx = (Hx(40539), Hx(1482));
-     const px = Object.entries(vx.g),
-       hx = 3e4;
- 
- ... (79 more removed lines; see GitHub link above)
+       f: () => rp,
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L103-L104` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L9-L10) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L103-L104)

```diff
-       i: () => ux,
-       l: () => hx,
+       k: () => Vp,
+       m: () => bp,
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L106` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L12) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L106)

```diff
-       p: () => Sx
+       q: () => Up
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L108-L116` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L14-L22) · [Before (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L108-L116)

```diff
-     var Kx = Hx(37471),
-       rx = Hx(4058),
-       vx = Hx(4066),
-       Bx = Hx(11376),
-       ox = Hx(1766),
-       fx = Hx(40256),
-       cx = Hx(76),
-       Tx = Hx(89),
-       px = Hx(1482);
+     var Zp = gp(38201),
+       Tp = gp(4273),
+       zp = gp(4281),
+       Op = gp(11654),
+       Dp = gp(1946),
+       ap = gp(41109),
+       Bp = gp(64),
+       Ip = gp(79),
+       lp = gp(1620);
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L120` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L26) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L120)

```diff
-       return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
+       return (0, Dp.h)(Tp.c, (0, Tp.C)()), (0, lp.jsx)(lp.Fragment, {
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L130` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L36) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L130)

```diff
-       (0, ox.j)(rx.i, (0, rx.C)());
+       (0, Dp.h)(Tp.c, (0, Tp.C)());
```

#### 9. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L134-L135` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L40-L41) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L134-L135)

```diff
-         Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
-       }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
+         gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
+       }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
```

#### 10. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L145` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L51) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L145)

```diff
-       return Ex || (Ex = new fx.e, Zx.set(xx, Ex)), Ex
+       return op || (op = new ap.d, qp.set(pp, op)), op
```

#### 11. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L155` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L61) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L155)

```diff
-         id: `clientGameHud-${Ex}`,
+         id: `clientGameHud-${op}`,
```

#### 12. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L163` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L69) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L163)

```diff
-       return (0, fx.i)(jx(xx))
+       return (0, ap.e)(Cp(pp))
```

#### 13. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L174` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L80) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L174)

```diff
-     const Gx = new fx.e;
+     const dp = new ap.d;
```

#### 14. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L177` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L83) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L177)

```diff
-       const xx = (0, fx.i)(Gx);
+       const pp = (0, ap.e)(dp);
```

#### 15. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L181` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L87) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L181)

```diff
-           "--top-hud-floor": `${xx}px`
+           "--top-hud-floor": `${pp}px`
```

#### 16. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L189` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L95) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L189)

```diff
-   40902: (xx, Ex, Hx) => {
+   38237: (pp, op, gp) => {
```

#### 17. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L191-L192` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L97) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L191-L192)

```diff
-       d: () => px,
-       h: () => Tx
+       d: () => bp
```

#### 18. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L194-L195` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L99-L100) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L194-L195)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
+     var Zp = gp(1607),
+       Tp = gp(1396),
```

#### 19. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L197-L200` → after: `L102-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L102-L106) · [Before (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L197-L200)

```diff
-       Bx = Hx(1772),
-       ox = Hx(1482);
-     const fx = 200,
-       cx = 160;
+       Op = gp(1981),
+       Dp = gp(1977),
+       ap = gp(2784),
+       Bp = gp(2552),
+       Ip = gp(1620);
```

#### 20. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L202-L203` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L108-L116) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L202-L203)

```diff
-     function Tx() {
-       return window.matchMedia("(max-width: 900px)").matches
+     function lp(pp) {
+       return Array.isArray(pp) ? pp.map((pp => "object" === typeof pp && "style" in pp && pp.style ? {
+         ...pp,
+         style: {
+           ...pp.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : pp)) : pp
```

#### 21. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L208-L213` → after: `L122-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L122-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L122-L127) · [Before (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L208-L213)

```diff
-         side: Ex,
-         defaultSize: Hx,
-         covers: rx,
-         onClose: Tx,
-         className: px,
-         children: hx
+         title: Tp,
+         buttonText: bp,
+         onClick: jp,
+         analyticsClick: qp,
+         touchPressOn: Cp,
+         compact: ip = !1
```

#### 22. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L215-L230` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L129-L132) · [Before (L215-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L215-L230)

```diff
-       const Px = (0, Kx.useRef)(null),
-         [Zx, jx] = (0, Kx.useState)(null),
-         [Yx, Sx] = (0, Kx.useState)(Hx);
-       Yx !== Hx && (Sx(Hx), jx(null));
-       const dx = (0, Kx.useRef)(null),
-         Gx = "top" === Ex || "bottom" === Ex,
-         ux = xx => Gx ? xx.clientY : xx.clientX,
-         ax = () => {
-           dx.current = null
-         };
-       return (0, ox.jsxs)("div", {
-         ref: Px,
-         className: vx()("ResizableSidePanel", Ex && `ResizableSidePanel-${Ex}`, px, {
-           Covers: "always" === rx,
-           CoversWhenNarrow: "narrow" === rx,
-           Dragged: null !== Zx
+       return (0, Ip.jsxs)(Zp.b, {
+         level: 2,
+         className: zp()("ShopHyperOffer", {
+           Compact: ip
```

#### 23. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L232-L272` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L134-L136) · [Before (L232-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L232-L272)

```diff
-         style: {
-           [Gx ? "height" : "width"]: null !== Zx && void 0 !== Zx ? Zx : Hx
-         },
-         children: [hx, Ex && (0, ox.jsx)("div", {
-           className: "ResizableSidePanelHandle",
-           role: "separator",
-           "aria-orientation": Gx ? "horizontal" : "vertical",
-           onPointerDown: xx => {
-             if (0 !== xx.button) return;
-             xx.preventDefault();
-             const Ex = Px.current,
-               Hx = Array.from(Ex.parentElement.children).reduce(((xx, Hx) => {
-                 const Kx = getComputedStyle(Hx);
-                 if (Hx === Ex || "0" === Kx.flexGrow) return xx;
-                 const rx = Gx ? Kx.minHeight : Kx.minWidth,
-                   vx = parseFloat(rx);
- ... (25 more removed lines; see GitHub link above)
+         "data-pad-focusable": !0,
+         ...(0, Op.getAnalyticsClickAttributes)(qp),
+         ...Cp ? (0, Dp.h)(jp, Cp) : {
```

#### 24. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L278-L352` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L155) · [Before (L278-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L278-L352)

```diff
-   40871: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => fx,
-       e: () => ox,
-       h: () => Bx
-     });
-     var Kx = Hx(40880),
-       rx = Hx(40884),
-       vx = Hx(1482);
-     const Bx = new Kx.e("aiHelperMistralSafetyCheck"),
-       ox = new rx.e((() => {
-         Bx.set(!0)
-       }), {
-         title: "aiHelperSafetyCheck:title",
-         confirmText: "aiHelperSafetyCheck:turnOn",
-         notice: async () => {
- ... (59 more removed lines; see GitHub link above)
+   7539: (pp, op, gp) => {
```

#### 25. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L354-L355` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L157) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L354-L355)

```diff
-       d: () => rx,
-       g: () => Kx
+       b: () => Dp
```

#### 26. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L357-L361` → after: `L159-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L159-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L159-L162) · [Before (L357-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L357-L361)

```diff
-     const Kx = {
-       key: "worldCode",
-       label: "World Code",
-       codeBlock: !1
-     };
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1620);
```

#### 27. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L363-L370` → after: `L164-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L164-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L164-L185) · [Before (L363-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L363-L370)

```diff
-     function rx(xx, Ex, Hx) {
-       return {
-         key: xx,
-         label: `Code block at ${Ex.join(", ")}`,
-         codeBlock: !0,
-         pos: Ex,
-         canChangePos: Hx
-       }
+     function Dp(pp) {
+       let {
+         columns: op,
+         rows: gp,
+         getRowKey: Tp,
+         renderRow: Dp,
+         className: ap
+       } = pp;
+       return (0, Op.jsxs)("table", {
+         className: zp()("Table", ap),
+         children: [(0, Op.jsx)("thead", {
+           children: (0, Op.jsx)("tr", {
+             children: op.map((pp => (0, Op.jsx)("th", {
+               children: pp.header
+             }, pp.key)))
+           })
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L373` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L188) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L373)

```diff
-   40917: (xx, Ex, Hx) => {
+   41516: (pp, op, gp) => {
```

#### 29. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L377` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L191) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L377)

```diff
-       g: () => Bx,
+       e: () => Tp,
```

#### 30. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L380-L381` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L194) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L380-L381)

```diff
-     const Kx = "code block",
-       rx = "World Code/";
+     var Zp = gp(64);
```

#### 31. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L384` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L197) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L384)

```diff
-       return xx.trim().toLowerCase().startsWith(rx.toLowerCase())
+       return Dp(pp, ap)
```

#### 32. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L388-L442` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L201) · [Before (L388-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L388-L442)

```diff
-       return xx.trim().slice(rx.length).replace(/^\.?\//, "")
-     }
-   },
-   40880: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => fx,
-       h: () => Tx
-     });
-     var Kx = Hx(76),
-       rx = Hx(30),
-       vx = Hx(42);
-     let Bx = null;
-     async function ox() {
-       var xx, Ex;
-       return Bx ??= Promise.resolve().then((() => Hx(1331))).then((xx => xx.userContextManager)), null !== (xx = null === (Ex = (await Bx).peekCurrentUserContextOwner()) || void 0 === Ex ? void 0 : Ex.whamm) && void 0 !== xx ? xx : null
-     }
- ... (39 more removed lines; see GitHub link above)
+       return Dp(pp, Bp)
```

#### 33. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L446-L449` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L205) · [Before (L446-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L446-L449)

```diff
-       return {
-         answer: xx.get(),
-         hasPlayer: null !== xx.getPlayer()
-       }
+       return `${Math.floor(pp/60)}:${String(pp%60).padStart(2,"0")}`
```

#### 34. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L452-L453` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L208-L209) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L452-L453)

```diff
-     function Tx(xx) {
-       const [Ex, Hx] = (0, Kx.useState)((() => cx(xx)));
+     function Dp(pp, op) {
+       const [, gp] = (0, Zp.useState)(null);
```

#### 35. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L455-L488` → after: `L211-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L211-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L211-L220) · [Before (L455-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L455-L488)

```diff
-         const Ex = xx.subscribe((() => {
-           Hx(cx(xx))
-         }));
-         return xx.refresh(), Ex
-       }), [xx]), Ex
-     }
-   },
-   40892: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx,
-       d: () => cx,
-       e: () => Tx,
-       i: () => fx,
-       k: () => px
-     });
-     var Kx = Hx(76),
- ... (18 more removed lines; see GitHub link above)
+         if (0 === pp) return;
+         const Zp = window.setInterval((() => {
+           const Zp = op(pp);
+           gp((op => (null === op || void 0 === op ? void 0 : op.endsAt) === pp && op.value === Zp ? op : {
+             endsAt: pp,
+             value: Zp
+           }))
+         }), 250);
+         return () => {
+           window.clearInterval(Zp)
```

#### 36. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L490` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L222) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L490)

```diff
-       }
+       }), [pp, op]), op(pp)
```

#### 37. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L494` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L226) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L494)

```diff
-       return "boolean" === typeof xx ? xx : null
+       return (pp - performance.now()) / 1e3
```

#### 38. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L501-L505` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L230) · [Before (L501-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L501-L505)

```diff
-       const [Ex, Hx] = (0, Kx.useState)(xx.get);
-       return (0, Kx.useEffect)((() => {
-         const Ex = xx.subscribe(Hx);
-         return Hx(xx.get()), Ex
-       }), [xx]), [Ex, xx.set]
+       return Math.max(0, Math.ceil(ap(pp)))
```

#### 39. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L508` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L233) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L508)

```diff
-   40846: (xx, Ex, Hx) => {
+   11654: (pp, op, gp) => {
```

#### 40. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L510` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L235-L236) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L510)

```diff
-       c: () => Kx
+       c: () => zp,
+       d: () => Tp
```

#### 41. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L512` → after: `L238-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L238-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L238-L251) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L512)

```diff
-     const Kx = "CodeEditorPopup"
+     let Zp = null;
+     const Tp = function(pp) {
+         const op = {
+           cycle: pp,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Zp = op, () => {
+           Zp === op && (Zp = null)
+         }
+       },
+       zp = () => {
+         var pp;
+         return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L514` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L253) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L514)

```diff
-   40897: (xx, Ex, Hx) => {
+   65367: (pp, op, gp) => {
```

#### 43. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L516-L517` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L255) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L516-L517)

```diff
-       c: () => cx,
-       e: () => fx
+       c: () => Tp
```

#### 44. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L519-L540` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L257) · [Before (L519-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L519-L540)

```diff
-     var Kx = Hx(1662),
-       rx = Hx(40871),
-       vx = Hx(40892),
-       Bx = Hx(40846);
- 
-     function ox(xx, Ex, Hx) {
-       xx ? Hx(!0) : Kx.NotificationProvider.showPromptPopup({
-         title: Ex,
-         confirmText: "general:yes",
-         destructive: !0,
-         cancelText: "general:no",
-         middleScreenPopupContainerClassName: Bx.c
-       }).getResult().then((xx => {
-         !0 === xx && Hx(!1)
-       }))
-     }
- ... (6 more removed lines; see GitHub link above)
+     const Zp = 1e3;
```

#### 45. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L542-L543` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L259-L261) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L542-L543)

```diff
-     function cx(xx) {
-       ox(xx, "codeEditorAiKeySafetyCheck:offWarning", vx.e.set)
+     function Tp(pp, op) {
+       const gp = performance.now() + pp;
+       return 0 !== op && Math.abs(gp - op) < Zp ? op : gp
```

#### 46. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L546` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L264) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L546)

```diff
-   40869: (xx, Ex, Hx) => {
+   41290: (pp, op, gp) => {
```

#### 47. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L548-L555` → after: `L266-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L266-L268) · [Before (L548-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L548-L555)

```diff
-       A: () => Qx,
-       D: () => hx,
-       F: () => qx,
-       H: () => Ax,
-       K: () => bx,
-       M: () => Xx,
-       b: () => Zx,
-       e: () => fx,
+       c: () => Ip,
+       f: () => zp,
+       g: () => bp,
```

#### 48. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L557-L563` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L270-L272) · [Before (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L557-L563)

```diff
-       k: () => nx,
-       n: () => ox,
-       q: () => Tx,
-       r: () => Px,
-       t: () => Yx,
-       u: () => ux,
-       y: () => wx
+       m: () => ap,
+       p: () => jp,
+       r: () => Bp
```

#### 49. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L565-L569` → after: `L274-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L274-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L274-L277) · [Before (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L565-L569)

```diff
-     var Kx = Hx(4021),
-       rx = Hx(40860);
-     const vx = "bloxd-world-code-directory-sync",
-       Bx = "handles",
-       ox = "[INVALID SCHEMATIC PLACEHOLDER]";
+     var Zp = gp(20),
+       Tp = gp(1817);
+     const zp = "clientGameKillfeedChanged";
+     let Op = null;
```

#### 50. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L571-L572` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L279-L280) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L571-L572)

```diff
-     function fx(xx, Ex) {
-       return `${xx}::${Ex}`
+     function Dp() {
+       return (0, Tp.f)() ? null : Op
```

#### 51. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L577` → after: `L284-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L284-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L284-L290) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L577)

```diff
-       return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
+       Zp.e.Zl(zp)
+     }
+ 
+     function Bp(pp) {
+       return Op = pp, ap(), () => {
+         Op === pp && (Op = null, ap())
+       }
```

#### 52. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L581-L592` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L296) · [Before (L581-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L581-L592)

```diff
-       return new Promise(((xx, Ex) => {
-         const Hx = indexedDB.open(vx, 1);
-         Hx.onupgradeneeded = () => {
-           const xx = Hx.result;
-           xx.objectStoreNames.contains(Bx) || xx.createObjectStore(Bx)
-         }, Hx.onsuccess = () => {
-           xx(Hx.result)
-         }, Hx.onerror = () => {
-           var xx;
-           Ex(null !== (xx = Hx.error) && void 0 !== xx ? xx : new Error("Failed to open directory sync IndexedDB"))
-         }
-       }))
+       return (0, Tp.f)() ? null : lp
```

#### 53. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L594-L607` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L298-L301) · [Before (L594-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L594-L607)

```diff
-     async function hx(xx, Ex) {
-       const Hx = await px();
-       try {
-         await new Promise(((Kx, rx) => {
-           const vx = Hx.transaction(Bx, "readwrite");
-           vx.objectStore(Bx).put(Ex, xx), vx.oncomplete = () => {
-             Kx()
-           }, vx.onerror = () => {
-             var xx;
-             rx(null !== (xx = vx.error) && void 0 !== xx ? xx : new Error("Failed to store directory handle"))
-           }
-         }))
-       } finally {
-         Hx.close()
+ 
+     function jp(pp) {
+       return lp = pp, Zp.e.Zl(Ip), () => {
+         lp === pp && (lp = null, Zp.e.Zl(Ip))
```

#### 54. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L610-L624` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L304-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L304-L314) · [Before (L610-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L610-L624)

```diff
-     async function Px(xx) {
-       const Ex = await px();
-       try {
-         return await new Promise(((Hx, Kx) => {
-           const rx = Ex.transaction(Bx, "readonly").objectStore(Bx).get(xx);
-           rx.onsuccess = () => {
-             var xx;
-             Hx(null !== (xx = rx.result) && void 0 !== xx ? xx : null)
-           }, rx.onerror = () => {
-             var xx;
-             Kx(null !== (xx = rx.error) && void 0 !== xx ? xx : new Error("Failed to load directory handle"))
-           }
-         }))
-       } finally {
-         Ex.close()
+   },
+   65362: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       e: () => Op
+     });
+     var Zp = gp(20),
+       Tp = gp(1901);
+     class zp {
+       constructor(pp, op) {
+         this.sliceEvent = pp, this.slices = op, this.seq = 0
```

#### 55. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L626-L640` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L316-L317) · [Before (L626-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L626-L640)

```diff
-     }
-     async function Zx(xx) {
-       const Ex = await px();
-       try {
-         await new Promise(((Hx, Kx) => {
-           const rx = Ex.transaction(Bx, "readwrite");
-           rx.objectStore(Bx).delete(xx), rx.oncomplete = () => {
-             Hx()
-           }, rx.onerror = () => {
-             var xx;
-             Kx(null !== (xx = rx.error) && void 0 !== xx ? xx : new Error("Failed to clear directory handle"))
-           }
-         }))
-       } finally {
-         Ex.close()
+       get(pp) {
+         return this.slices[pp]
```

#### 56. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L642-L660` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L319-L327) · [Before (L642-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L642-L660)

```diff
-     }
-     async function jx(xx) {
-       const Ex = {
-         mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
-       };
-       return "granted" === await xx.queryPermission(Ex) || "granted" === await xx.requestPermission(Ex)
-     }
-     async function Yx(xx) {
-       if (!Tx()) return null;
-       try {
-         const Ex = await window.showDirectoryPicker({
-           mode: "readwrite"
-         });
-         return await hx(xx, Ex), Ex
-       } catch (Ex) {
-         if (function(xx) {
- ... (3 more removed lines; see GitHub link above)
+       set(pp, op) {
+         this.slices[pp] = op, Zp.e.Zl(this.sliceEvent(pp), op, !0)
+       }
+       entry(pp) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: pp
+         }
```

#### 57. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L664-L665` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L331-L332) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L664-L665)

```diff
-     function Sx(xx) {
-       return xx.startsWith(".") || cx.has(xx)
+     function Op(pp, op) {
+       return (0, Tp.b)(pp.sliceEvent(op), (() => pp.get(op)))
```

#### 58. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L669-L692` → after: `L345-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L345-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L345-L363) · [Before (L669-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L669-L692)

```diff
-       if (!xx) return !0;
-       const Ex = xx.split("/");
-       for (const Hx of Ex)
-         if ("" === Hx || "." === Hx || ".." === Hx) return !1;
-       return !0
-     }
-     async function Gx(xx, Ex, Hx) {
-       for await (const [vx, Bx] of xx.entries()) {
-         if ("directory" === Bx.kind) {
-           if (Sx(vx)) continue;
-           const xx = Ex ? `${Ex}/${vx}` : vx;
-           if (!dx(xx)) continue;
-           await Gx(Bx, xx, Hx);
-           continue
-         }
-         const xx = Ex ? `${Ex}/${vx}` : vx;
- ... (8 more removed lines; see GitHub link above)
+       let {
+         place: op,
+         hidden: gp = !1,
+         children: Zp
+       } = pp;
+       return "OverHotbar" !== op ? (0, Op.jsx)("div", {
+         className: Tp()("ClientGameCentreSlot", op, {
+           Hidden: gp
+         }),
+         children: Zp
+       }) : (0, Op.jsx)(zp.f, {
+         children: (0, Op.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, Op.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: Zp
+ ... (3 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L696-L840` → after: `L375-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L375-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L375-L382) · [Before (L696-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L696-L840)

```diff
-       return !(!xx || xx !== xx.trim() || xx.startsWith("/") || xx.includes("\\") || xx.includes("\0")) && dx(xx)
-     }
-     async function Rx(xx, Ex, Hx) {
-       const Kx = Ex.split("/"),
-         rx = Kx[Kx.length - 1];
-       let vx = xx;
-       for (let Bx = 0; Bx < Kx.length - 1; Bx++) vx = await vx.getDirectoryHandle(Kx[Bx], {
-         create: Hx
-       });
-       return {
-         dir: vx,
-         fileName: rx
-       }
-     }
-     async function tx(xx, Ex, Hx) {
-       if (!ax(Ex)) throw new Error(`Refusing to write unsafe path: ${Ex}`);
- ... (129 more removed lines; see GitHub link above)
+       let {
+         status: op,
+         cards: gp
+       } = pp;
+       const Op = (0, Zp.i)("localPlayerAlive");
+       return (0, Tp.l)() ? null : (0, zp.jsxs)(zp.Fragment, {
+         children: [op, Op && gp]
+       })
```

#### 60. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L843` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L385) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L843)

```diff
-   40495: (xx, Ex, Hx) => {
+   65379: (pp, op, gp) => {
```

#### 61. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L845-L849` → after: `L387-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L387-L390) · [Before (L845-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L845-L849)

```diff
-       c: () => wx,
-       f: () => bx,
-       j: () => Qx,
-       m: () => tx,
-       q: () => Ax
+       d: () => ip,
+       g: () => rp,
+       i: () => qp,
+       k: () => Up
```

#### 62. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L851-L852` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L392-L393) · [Before (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L851-L852)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
+     var Zp = gp(64),
+       Tp = gp(1396),
```

#### 63. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L854-L879` → after: `L395-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L395-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L395-L402) · [Before (L854-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L854-L879)

```diff
-       Bx = Hx(4629),
-       ox = Hx(452),
-       fx = Hx(4028),
-       cx = Hx(5932),
-       Tx = Hx(30),
-       px = Hx(2460),
-       hx = Hx(42),
-       Px = Hx(2487),
-       Zx = Hx(25),
-       jx = Hx(2398),
-       Yx = Hx(1722),
-       Sx = Hx(11554),
-       dx = Hx(2426),
-       Gx = Hx(1391),
-       ux = Hx(40503),
-       ax = Hx(1482);
- ... (10 more removed lines; see GitHub link above)
+       Op = gp(1875),
+       Dp = gp(1607),
+       ap = gp(38592),
+       Bp = gp(41516),
+       Ip = gp(18),
+       lp = gp(1521),
+       bp = gp(1620);
+     const jp = 10;
```

#### 64. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L881-L931` → after: `L404-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L404-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L404-L421) · [Before (L881-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L881-L931)

```diff
-     function Ax(xx, Ex, Hx) {
-       const rx = (0, Kx.useRef)(Hx);
-       rx.current = Hx;
-       const vx = (0, Kx.useRef)({
-         card: xx,
-         ms: 0
-       });
-       (0, Kx.useEffect)((() => {
-         if (Ex || null === xx) return;
-         vx.current.card !== xx && (vx.current = {
-           card: xx,
-           ms: 0
-         });
-         const Hx = vx.current,
-           Kx = performance.now(),
-           Bx = setTimeout((() => {
- ... (35 more removed lines; see GitHub link above)
+     function qp(pp) {
+       let {
+         waiting: op,
+         waitingFor: gp,
+         startsAt: Tp,
+         lead: zp,
+         children: Op
+       } = pp;
+       const [Bp, Ip] = (0, Zp.useState)(null), [lp, jp] = (0, Zp.useState)(null), {
+         top: qp
+       } = (0, ap.I)(Bp, lp);
+       return (0, bp.jsx)("div", {
+         ref: jp,
+         className: "LobbyStatusContainer",
+         style: null === qp ? void 0 : {
+           top: qp
+ ... (2 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L933-L941` → after: `L423-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L423-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L423-L433) · [Before (L933-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L933-L941)

```diff
-           className: vx()("ControlsTutorialDiv", {
-             Covered: jx
-           }),
-           children: [(0, ax.jsx)(Qx, {}), (0, ax.jsx)(wx, {
-             header: "Sprint",
-             noaAction: "sprint"
-           }), (0, ax.jsx)(wx, {
-             header: "Jump",
-             noaAction: "jump"
+           className: "LobbyStatus",
+           children: [(0, bp.jsx)(Cp, {
+             waiting: op,
+             waitingFor: gp,
+             startsAt: Tp,
+             lead: zp
+           }), void 0 !== Op && (0, bp.jsx)(Dp.b, {
+             level: 3,
+             surface: "hud",
+             className: "LobbyStatusRow",
+             children: Op
```

#### 66. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L943-L947` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L435) · [Before (L943-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L943-L947)

```diff
-         }) : null, Gx && (0, ax.jsx)(nx, {
-           covered: jx
-         }), (0, ax.jsx)(Dx, {
-           showingMovementControls: "done" !== rx
-         })]
+         })
```

#### 67. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L949` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L437) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L949)

```diff
-     }));
+     }
```

#### 68. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L951-L959` → after: `L439-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L439-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L439-L460) · [Before (L951-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L951-L959)

```diff
-     function Qx() {
-       const xx = (0, Yx.z)();
-       return (0, ax.jsxs)("div", {
-         className: "KeyControlDiv",
-         children: [(0, ax.jsx)("div", {
-           className: "KeyHeader",
-           children: "Move"
-         }), xx && (0, ax.jsx)(jx.c, {
-           noaAction: "forward"
+     function Cp(pp) {
+       let {
+         waiting: op,
+         waitingFor: gp,
+         startsAt: Zp,
+         lead: Tp
+       } = pp;
+       const {
+         t: Op
+       } = (0, lp.D)(), ap = (0, Bp.i)(op ? 0 : Zp);
+       return (0, bp.jsxs)(Dp.b, {
+         level: 3,
+         surface: "hud",
+         className: "LobbyCountdown",
+         children: [void 0 !== Tp && (0, bp.jsx)("span", {
+           className: "LobbyCountdownLead",
+ ... (6 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L961-L974` → after: `L462-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L462-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L462-L469) · [Before (L961-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L961-L974)

```diff
-           children: [(0, ax.jsx)("div", {
-             className: "WasdKeysTopRow",
-             children: (0, ax.jsx)(jx.c, {
-               noaAction: "forward"
-             })
-           }), (0, ax.jsxs)("div", {
-             className: "WasdKeysBottomRow",
-             children: [(0, ax.jsx)(jx.c, {
-               noaAction: "left"
-             }), (0, ax.jsx)(jx.c, {
-               noaAction: "backward"
-             }), (0, ax.jsx)(jx.c, {
-               noaAction: "right"
-             })]
+           children: [(0, bp.jsx)("span", {
+             className: "LobbyCountdownLabel",
+             children: Op("clientGameLobby:startingIn")
+           }), (0, bp.jsx)("span", {
+             className: zp()("LobbyCountdownTime", {
+               Soon: ap < jp
+             }),
+             children: (0, Bp.d)(ap)
```

#### 70. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L982` → after: `L477-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L477-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L477-L483) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L982)

```diff
-         covered: Ex
+         count: op,
+         cap: gp,
+         mine: Zp,
+         style: Tp,
+         label: Op,
+         className: Dp,
+         title: ap
```

#### 71. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L986-L989` → after: `L487-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L487-L491) · [Before (L986-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L986-L989)

```diff
-       } = (0, Gx.J)(), Kx = (0, fx.l)("useInventory");
-       return (0, ax.jsxs)("div", {
-         className: vx()("ControlsTutorialDiv", {
-           Covered: Ex
+       } = (0, lp.D)();
+       return (0, bp.jsxs)("span", {
+         className: zp()("LobbyPad", Dp, {
+           Mine: Zp,
+           Full: op >= gp
```

#### 72. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L991-L1002` → after: `L493-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L493-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L493-L500) · [Before (L991-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L991-L1002)

```diff
-         children: [(0, ax.jsx)(wx, {
-           header: Hx("controller:tutorialMine"),
-           noaAction: "primary-fire"
-         }), (0, ax.jsx)(wx, {
-           header: Hx("controller:tutorialPlace"),
-           noaAction: "alt-fire"
-         }), !1 !== Kx && (0, ax.jsx)(wx, {
-           header: Hx("controller:tutorialInventory"),
-           noaAction: "OpenInventory"
-         }), (0, ax.jsx)(wx, {
-           header: Hx("controller:tutorialPause"),
-           noaAction: "OpenSettings"
+         style: Tp,
+         title: ap,
+         children: [Op, (0, bp.jsx)("span", {
+           className: "LobbyPadCount",
+           children: Bp("clientGameLobby:teamCount", {
+             count: op,
+             cap: gp
+           })
```

#### 73. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1009-L1010` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L507) · [Before (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1009-L1010)

```diff
-         header: Ex,
-         noaAction: Hx
+         onPad: op
```

#### 74. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1012-L1019` → after: `L509-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L509-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L509-L516) · [Before (L1012-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1012-L1019)

```diff
-       return (0, ax.jsxs)("div", {
-         className: "KeyControlDiv",
-         children: [(0, ax.jsx)("div", {
-           className: "KeyHeader",
-           children: Ex
-         }), (0, ax.jsx)(jx.c, {
-           noaAction: Hx
-         })]
+       const {
+         t: gp
+       } = (0, lp.D)(), {
+         isTouchScreen: Zp
+       } = (0, Ip.m)(["isTouchScreen"]);
+       return (0, bp.jsx)("span", {
+         className: "LobbyTeamHint",
+         children: gp(Zp ? "clientGameLobby:teamHintTouch" : op ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
```

#### 75. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1025` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L522-L523) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1025)

```diff
-         showingMovementControls: Ex
+         count: op,
+         max: gp
```

#### 76. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1028-L1066` → after: `L526-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L526-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L526-L535) · [Before (L1028-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1028-L1066)

```diff
-         isTouchScreen: Hx
-       } = (0, Zx.j)(["isTouchScreen"]), rx = (0, Yx.z)(), vx = (0, dx.c)("OpenShop"), [Bx, ox] = (0, Kx.useState)(!1), cx = `SeenShopControls|${(0,Px.l)("connectedGame",(xx=>xx.gameNameWithVariation))}`, jx = () => (!(0, Yx.k)() || null !== (0, Sx.d)("OpenShop")) && !hx.j.getItem … [truncated]
-         ox(!1)
-       }), 7e3));
-       (0, Kx.useEffect)((() => {
-         let xx;
-         const Ex = Tx.l.subscribe("showShopTutorial", (() => {
-           jx() && (xx = Gx())
-         }));
-         return () => {
-           clearTimeout(xx), Tx.l.unsubscribe(Ex)
-         }
-       }), [Ex]);
-       const ux = (0, Kx.useRef)();
-       return (0, fx.i)("currencyAmounts", (xx => {
-         if (jx()) {
- ... (23 more removed lines; see GitHub link above)
+         t: Zp
+       } = (0, lp.D)();
+       return (0, bp.jsxs)("span", {
+         className: "LobbyPlayers",
+         children: [(0, bp.jsx)(Op.e, {
+           name: "user-group"
+         }), Zp("clientGameLobby:players", {
+           count: op,
+           max: gp
+         })]
```

#### 77. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1070` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L539) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1070)

```diff
-   40556: (xx, Ex, Hx) => {
+   65341: (pp, op, gp) => {
```

#### 78. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1072-L1073` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L541-L542) · [Before (L1072-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1072-L1073)

```diff
-       d: () => bx,
-       f: () => Qx
+       b: () => Op,
+       d: () => ap
```

#### 79. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1075-L1122` → after: `L544-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L544-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L544-L588) · [Before (L1075-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1075-L1122)

```diff
-     var Kx = Hx(76);
-     const rx = Hx.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
-       vx = Hx.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
-       Bx = Hx.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
-       ox = Hx.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
-       fx = Hx.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
-       cx = Hx.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
-       Tx = Hx.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
-       px = Hx.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
-       hx = Hx.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
-       Px = Hx.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
-       Zx = Hx.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
-       jx = Hx.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
-       Yx = Hx.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
-       Sx = Hx.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
-       dx = Hx.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
- ... (32 more removed lines; see GitHub link above)
+     var Zp = gp(65346),
+       Tp = gp(45343),
+       zp = gp(20);
+     const Op = "clientGame:mapVote";
+     class Dp {
+       constructor(pp, op) {
+         this.Zl = pp, this.api = op, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = pp => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: pp
+           }), this.flush()
+         }, this.addMap = (pp, op) => {
+           this.api.sendMessageToServer(Zp.e, {
+ ... (29 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1124` → after: `L590-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L590-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L590-L618) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1124)

```diff
-       }), [])
+       }
+       dispose() {
+         this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
+       }
+       flush() {
+         const pp = this.view.pending;
+         this.unsent && null !== pp && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Zp.l, {
+           lobbyMapKey: pp
+         }), this.spacingTimer = setTimeout((() => {
+           this.spacingTimer = null, this.flush()
+         }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
+           this.pendingTimer = null, this.unsent || this.view.pending !== pp || this.set({
+             ...this.view,
+             pending: null
+           })
+         }), Tp.b))
+ ... (13 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1127` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L621) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1127)

```diff
-   40509: (xx, Ex, Hx) => {
+   65383: (pp, op, gp) => {
```

#### 82. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1131-L1135` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L625-L626) · [Before (L1131-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1131-L1135)

```diff
-     var Kx = Hx(1475),
-       rx = Hx(76),
-       vx = Hx(89),
-       Bx = Hx(1391),
-       ox = Hx(1311),
+     var Zp = gp(64),
+       Tp = gp(1396),
```

#### 83. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1137-L1144` → after: `L628-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L628-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L628-L658) · [Before (L1137-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1137-L1144)

```diff
-       cx = Hx(2185),
-       Tx = Hx(1700),
-       px = Hx(1497),
-       hx = Hx(1811),
-       Px = Hx(2090),
-       Zx = Hx(1803),
-       jx = Hx(1482);
-     const Yx = 14;
+       Op = gp(65346),
+       Dp = gp(41491),
+       ap = gp(1875),
+       Bp = gp(38237),
+       Ip = gp(2699),
+       lp = gp(2682),
+       bp = gp(7537),
+       jp = gp(1607),
+       qp = gp(4191),
+       Cp = gp(2561),
+       ip = gp(6651),
+       Up = gp(5196),
+       rp = gp(1946),
+       dp = gp(1662),
+       Vp = gp(1678),
+       vp = gp(18),
+ ... (15 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1147-L1151` → after: `L661-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L661-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L661-L683) · [Before (L1147-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1147-L1151)

```diff
-       let {
-         className: Ex,
-         triggerElementRef: Hx,
-         options: ox
-       } = xx;
+       var op;
+       let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lp;
+       return null !== (op = (0, Jp.b)(gp, pp)) && void 0 !== op ? op : null
+     }
+     var Mp = gp(45343),
+       np = gp(2246),
+       Xp = gp(4604);
+     var mp = gp(4208),
+       Wp = gp(2611),
+       cp = gp(1780),
+       Gp = gp(1591),
+       wp = gp(4544),
+       Pp = gp(1620);
+     const Hp = 1e4,
+       Yp = 6e4;
+     let xp = null;
+ ... (7 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1154-L1157` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L686) · [Before (L1154-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1154-L1157)

```diff
-       } = (0, Bx.J)(), [dx, Gx] = (0, rx.useState)(!1), [ux, ax] = (0, rx.useState)({
-         x: 0,
-         y: 0
-       }), Rx = (0, rx.useRef)(null);
+       } = (0, Fp.D)(), [Dp, ap] = (0, Zp.useState)(!1), [Bp, Ip] = (0, Zp.useState)(!1), lp = Tp && "open" === (null === pp || void 0 === pp ? void 0 : pp[0]) ? pp[1] : null, bp = Tp && "pending" === (null === pp || void 0 === pp ? void 0 : pp[0]);
```

#### 86. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1159-L1181` → after: `L688-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L688-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L688-L694) · [Before (L1159-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1159-L1181)

```diff
-         let xx = null;
-         const Ex = Ex => {
-             xx = {
-               x: Ex.clientX,
-               y: Ex.clientY
-             }
-           },
-           Kx = Ex => {
-             if (null === xx || !(0, Zx.b)(xx, Ex)) return;
-             xx = null;
-             const Hx = Yx * (0, cx.getRemInPx)();
-             ax({
-               x: Math.min(Ex.clientX, window.innerWidth - Hx - 5),
-               y: Ex.clientY
-             }), Gx((xx => !xx))
-           },
- ... (7 more removed lines; see GitHub link above)
+         if (!Tp) return;
+         op.showAddMap(!0);
+         const pp = setInterval((() => {
+           op.showAddMap(!0)
+         }), Hp);
+         return () => {
+           clearInterval(pp), op.showAddMap(!1)
```

#### 87. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1183-L1209` → after: `L696-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L696-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L696-L718) · [Before (L1183-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1183-L1209)

```diff
-       }), [Hx]), (0, rx.useEffect)((() => {
-         if (dx) return (0, Px.b)("pointerdown", (xx => {
-           !Rx.current || Rx.current.contains(xx.target) || Hx.current.contains(xx.target) || Gx(!1)
-         }))
-       }), [dx, Hx]), (0, rx.useLayoutEffect)((() => {
-         if (!dx || !Rx.current) return;
-         const xx = Rx.current.getBoundingClientRect().height,
-           Ex = Math.max(5, window.innerHeight - xx - 5);
-         ux.y > Ex && ax({
-           x: ux.x,
-           y: Ex
-         })
-       }), [dx, ux]), (0, px.t)("popup", Rx, (() => {
-         Gx(!1)
-       }), dx);
-       const tx = ox.filter((xx => !1 !== xx.show));
- ... (11 more removed lines; see GitHub link above)
+       }), [Tp, op]), (0, Zp.useEffect)((() => {
+         if (!Bp) return;
+         const pp = setTimeout((() => {
+           Ip(!1)
+         }), Mp.b);
+         return () => {
+           clearTimeout(pp)
+         }
+       }), [Bp, pp]);
+       const jp = bp || void 0 !== pp && null !== pp && "open" !== pp[0];
+       (0, Zp.useEffect)((() => {
+         jp && Bp && Ip(!1)
+       }), [jp, Bp]), (0, Zp.useEffect)((() => {
+         null === lp && ap(!1)
+       }), [lp]);
+       return {
+ ... (7 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1211-L1298` → after: `L720-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L720-L723) · [Before (L1211-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1211-L1298)

```diff
-         children: tx.map((xx => {
-           let {
-             icon: Ex,
-             text: Hx,
-             onPointerDown: Kx,
-             analyticsClick: rx
-           } = xx;
-           return (0, jx.jsxs)("div", {
-             className: "FloatingAction",
-             "data-pad-focusable": !0,
-             onPointerUp: xx => {
-               void 0 !== rx && (0, hx.reportAnalyticsClick)(rx), Kx(xx), Gx(!1), xx.stopPropagation()
-             },
-             children: [(0, jx.jsx)(Tx.c, {
-               name: Ex
-             }), (0, jx.jsx)("div", {
- ... (72 more removed lines; see GitHub link above)
+         pressBack: () => {
+           (0, np.f)({
+             id: "map_vote.add_map_back"
+           }), ap(!1)
```

#### 89. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1300-L1304` → after: `L725-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L725-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L725-L752) · [Before (L1300-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1300-L1304)

```diff
-         Hx = () => {
-           clearTimeout(xx)
-         };
-       return window.addEventListener("focus", Hx), window.addEventListener("blur", Ex), () => {
-         window.removeEventListener("blur", Ex), window.removeEventListener("focus", Hx), clearTimeout(xx)
+         buy: pp => {
+           const [Zp, Tp, Dp] = pp;
+           (0, np.f)({
+             id: "map_vote.add_map_pick",
+             value: Zp
+           });
+           const Bp = function() {
+             var pp, op;
+             const gp = null !== (pp = null === (op = wp.premiumCurrencyWalletStore.getState().data) || void 0 === op ? void 0 : op.balance) && void 0 !== pp ? pp : null,
+               Zp = Qp();
+             if (null === gp || null === Zp) return null;
+             return gp < Zp ? "short" : "decline"
+           }();
+           (async function(pp, op, gp) {
+             const Zp = kp(pp);
+             return null === Zp ? null : await (0, Xp.k)(op, gp, Zp.price, `inGameItem:${pp}`) ? Zp.price : null
+ ... (12 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1315-L1327` → after: `L756-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L756-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L756-L760) · [Before (L1315-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1315-L1327)

```diff
-     function bx() {
-       return (0, Tx.jsx)("svg", {
-         className: "TouchHand",
-         viewBox: "0 0 64 64",
-         "aria-hidden": !0,
-         children: (0, Tx.jsx)("path", {
-           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
-           strokeWidth: "3",
-           strokeLinejoin: "round"
-         })
-       })
-     }
-     const Qx = (0, rx.memo)((function() {
+     function hp(pp) {
+       let {
+         name: op,
+         src: gp
+       } = pp;
```

#### 91. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1330-L1365` → after: `L763-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L763-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L763-L775) · [Before (L1330-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1330-L1365)

```diff
-       } = (0, tx.J)(), Ex = (0, Gx.m)(), [Hx, Kx] = (0, rx.useState)((() => !Rx.j.getItem(Ax))), vx = (0, rx.useRef)(0);
-       if ((0, rx.useEffect)((() => {
-           if (!Hx || Ex) return;
-           Rx.j.setItem(Ax, !0);
-           const xx = performance.now(),
-             rx = setTimeout((() => {
-               Kx(!1)
-             }), 9e3 - vx.current);
-           return () => {
-             clearTimeout(rx), vx.current += performance.now() - xx
-           }
-         }), [Hx, Ex]), !Hx) return null;
-       const ox = [
-         ["Stick", xx("controls:touchCardMove")],
-         ["Swipe", xx("controls:touchCardLook")],
-         ["Hold", xx("controls:touchCardBreak")],
- ... (20 more removed lines; see GitHub link above)
+       } = (0, Fp.D)();
+       return (0, Pp.jsxs)("div", {
+         className: "MapAddConfirmCard",
+         children: [(0, Pp.jsx)("img", {
+           alt: "",
+           src: gp
+         }), (0, Pp.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: op
+         }), (0, Pp.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: Zp("mapPick:confirmText")
+         })]
```

#### 92. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1367-L1370` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L777) · [Before (L1367-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1367-L1370)

```diff
-     }));
-     var nx = Hx(4629),
-       wx = Hx(2185),
-       Dx = Hx(3779);
+     }
```

#### 93. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1372-L1375` → after: `L779-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L779-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L779-L808) · [Before (L1372-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1372-L1375)

```diff
-     function Fx() {
-       var xx;
-       const Ex = null === (xx = document.querySelector(".JoystickZone")) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
-       return Ex && Ex.width > 0 ? Ex : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
+     function tp(pp) {
+       let {
+         price: op
+       } = pp;
+       return (0, Pp.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, Pp.jsx)(mp.e, {}), op]
+       })
+     }
+ 
+     function ep(pp) {
+       let {
+         adding: op,
+         price: gp,
+         onOpen: Zp
+       } = pp;
+ ... (14 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1505` → after: `L813-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L813-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L813-L816) · [Before (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1505)

```diff
-         goals: Ex
+         maps: op,
+         imageDir: gp,
+         onPick: Zp,
+         onBack: Tp
```

#### 95. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1509-L1512` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L820) · [Before (L1509-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1509-L1512)

```diff
-       } = (0, tx.J)(), {
-         steps: Kx,
-         current: rx
-       } = Ex, vx = Kx.filter((xx => xx.done)).length, ox = Kx[rx];
+       } = (0, Fp.D)();
```

#### 96. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1514-L1516` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L822) · [Before (L1514-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1514-L1516)

```diff
-         className: Bx()("StarterGoalsCard", {
-           AllDone: void 0 === ox
-         }),
+         className: "MapAddPicker",
```

#### 97. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1518` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L824) · [Before (L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1518)

```diff
-           className: "StarterGoalsHeader",
+           className: "MapVoteHeader MapAddPickerHeader",
```

#### 98. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1520-L1539` → after: `L826-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L826-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L826-L834) · [Before (L1520-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1520-L1539)

```diff
-             children: Hx("classicGame:starterGoalsTitle")
-           }), (0, Tx.jsxs)("span", {
-             children: [vx, "/", Kx.length]
-           })]
-         }), ox && (0, Tx.jsxs)("div", {
-           className: "StarterGoalsStep",
-           children: [(0, Tx.jsx)("div", {
-             className: "StarterGoalsIcon",
-             children: (0, Tx.jsx)(gx.e, {
-               itemName: ox.icon,
-               amount: 0
-             })
-           }), (0, Tx.jsxs)("div", {
-             className: "StarterGoalsText",
-             children: [(0, Tx.jsx)("div", {
-               children: Hx(ox.textKey)
- ... (4 more removed lines; see GitHub link above)
+             className: "MapVoteTitle",
+             children: zp("mapPick:pickTitle")
+           }), (0, Pp.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, Ap.h)(Tp, "pointerup"),
+             children: [(0, Pp.jsx)(ap.e, {
+               name: "arrow-left"
+             }), zp("mapPick:back")]
```

#### 99. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1541` → after: `L836-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L836-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L836-L848) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1541)

```diff
-         }, ox.textKey)]
+         }), (0, Pp.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: op.map((pp => {
+             const [op, Tp, zp] = pp;
+             return (0, Pp.jsx)(Kp, {
+               name: Tp,
+               src: `/textures/games/${gp}/${zp}`,
+               onPick: () => {
+                 Zp(pp)
+               }
+             }, op)
+           }))
+         })]
```

#### 100. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1729` → after: `L854-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L854-L856) · [Before (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1729)

```diff
-         slotIdx: ox
+         name: op,
+         src: gp,
+         onPick: Tp
```

#### 101. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1731-L1777` → after: `L858-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L858-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L858-L872) · [Before (L1731-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1731-L1777)

```diff
-       const px = (0, ix.l)("hotbar", (xx => {
-           var Ex;
-           return null !== (Ex = xx.items[ox]) && void 0 !== Ex ? Ex : null
-         })),
-         hx = (0, ix.l)("hotbar", (xx => xx.ammo)),
-         [Px, Zx] = (0, rx.useState)(!1),
-         jx = (0, rx.useRef)(null),
-         [Yx, Sx] = (0, rx.useState)(null),
-         [dx, Gx] = (0, rx.useState)(null),
-         ux = (0, ax.f)("maxAuraLevel"),
-         Rx = (0, mx.f)(),
-         tx = (0, kx.e)(),
-         Ax = (0, rx.useCallback)((() => {
-           if (clearTimeout(jx.current), px) {
-             var xx, Ex, Hx, Kx;
-             const ox = px.displayName,
- ... (31 more removed lines; see GitHub link above)
+       const [zp, Op] = (0, Zp.useState)(!1);
+       return (0, Pp.jsxs)(jp.b, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, Ap.h)(Tp, "pointerup"),
+         children: [(0, Pp.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !zp && (0, Pp.jsx)("img", {
+             alt: "",
+             src: gp,
+             onError: () => {
+               Op(!0)
```

#### 102. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1779-L1819` → after: `L874-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L874-L878) · [Before (L1779-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1779-L1819)

```diff
-             Sx(fx), Gx(null !== (Hx = null === (Kx = px.attributes.customAttributes) || void 0 === Kx ? void 0 : Kx.enchantmentTier) && void 0 !== Hx ? Hx : null)
-           } else Sx(null), Gx(null);
-           Zx(!0), tx();
-           const ox = null === px || void 0 === px ? void 0 : px.attributes.customAttributes;
-           void 0 === (null === ox || void 0 === ox ? void 0 : ox.shotsLeft) && (jx.current = setTimeout((() => {
-             Zx(!1)
-           }), 2e3))
-         }), [null === px || void 0 === px ? void 0 : px.name, ox, null === px || void 0 === px ? void 0 : px.instance, null === px || void 0 === px ? void 0 : px.displayName]);
-       (0, rx.useEffect)((() => (Ax(), () => {
-         clearTimeout(jx.current), Zx(!1)
-       })), [null === px || void 0 === px ? void 0 : px.name, ox, null === px || void 0 === px ? void 0 : px.instance, Ax]);
-       const bx = null === px || void 0 === px || null === (Ex = px.attributes.customAttributes) || void 0 === Ex ? void 0 : Ex.shotsLeft,
-         Qx = void 0 === bx ? null : (0, Tx.jsx)("div", {
-           className: "SelectedItemShotsLeft",
-           children: `${bx}|${px.requiresAmmo?`${hx}x${px.clipSize}`:px.clipSize}`
-         }),
- ... (25 more removed lines; see GitHub link above)
+           })
+         }), (0, Pp.jsx)("span", {
+           className: "MapAddPickerMapName",
+           children: op
+         })]
```

#### 103. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1838` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L883) · [Before (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1838)

```diff
-       var Ex, Hx;
+       var op;
```

#### 104. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1840-L1841` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L885) · [Before (L1840-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1840-L1841)

```diff
-         anim: Kx,
-         onComplete: vx
+         addedBy: gp
```

#### 105. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1843-L1884` → after: `L887-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L887-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L887-L899) · [Before (L1843-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1843-L1884)

```diff
-       const ox = null !== (Ex = Kx.delayMs) && void 0 !== Ex ? Ex : 0,
-         fx = null !== (Hx = Kx.durationMs) && void 0 !== Hx ? Hx : 350,
-         [cx, px] = (0, rx.useState)(Kx.from),
-         [hx, Px] = (0, rx.useState)(0 === ox),
-         [Zx, jx] = (0, rx.useState)(!1),
-         Yx = (0, rx.useRef)(!1);
-       return (0, rx.useEffect)((() => {
-         let xx, Ex;
-         const Hx = () => {
-             Yx.current = !0, Px(!0), xx = requestAnimationFrame((() => {
-               Ex = requestAnimationFrame((() => {
-                 px({
-                   x: Kx.to.x,
-                   y: Kx.to.y
-                 }), jx(!0)
-               }))
- ... (26 more removed lines; see GitHub link above)
+       const {
+         t: Zp
+       } = (0, Fp.D)(), Tp = null === (op = (0, Rp.i)("players").byId[gp]) || void 0 === op ? void 0 : op.name, zp = Tp ? Zp("mapPick:addedBy", {
+         player: (0, Gp.d)(Tp, Wp.gameBridge.latest("hiddenPlayerNames"))
+       }) : Zp("mapPick:addedTag");
+       return (0, Pp.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, Pp.jsx)(ap.e, {
+           name: "plus"
+         }), (0, Pp.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: zp
+         })]
```

#### 106. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1887-L1897` → after: `L902-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L902-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L902-L915) · [Before (L1887-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1887-L1897)

```diff
-     var cE = Hx(735),
-       TE = Hx(5861),
-       pE = Hx(5866);
-     var hE = Hx(1124),
-       PE = Hx(1319),
-       ZE = Hx(4149),
-       jE = Hx(11645);
- 
-     function YE(xx) {
-       return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(xx)) >= 0
-     }
+     var po = gp(4344),
+       oo = gp(2777),
+       go = gp(6167),
+       Zo = gp(1432),
+       To = gp(20);
+     const zo = 4,
+       Oo = 1e3,
+       Do = [".LobbyStatus"],
+       ao = [...Do, ".ChatIconWrapper", ".ChatInputWrapper"],
+       Bo = [...ao, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       Io = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
+       bo = [...Io, ".HotBarContainer.Touch .TouchInventoryKey"];
+     const jo = "mapVoteStrip",
+       qo = 8;
```

#### 107. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1900-L1901` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L918-L919) · [Before (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1900-L1901)

```diff
-       const xx = document.documentElement.classList;
-       return !jE.h.some((Ex => xx.contains(Ex))) && YE("--touch-hotbar-open-ends-spare")
+       const pp = (0, dp.w)();
+       return 1 === pp.length && pp[0] === jo && ((0, dp.x)(jo), !0)
```

#### 108. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1903-L1957` → after: `L921-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L921-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L921-L974) · [Before (L1903-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1903-L1957)

```diff
-     var dE = Hx(11659),
-       GE = Hx(1480),
-       uE = Hx(37520),
-       aE = Hx(37491),
-       RE = Hx(4058);
-     const tE = new Set(["inventory", "ironChestPasskeyInput"]);
-     var AE = Hx(6100),
-       bE = Hx(2651);
-     const QE = (0, rx.memo)((function() {
-         const [xx, Ex] = (0, rx.useState)(0), Hx = (0, ax.l)("useFullInventory"), Kx = (0, ax.f)("highlightedHotbarSlots"), {
-           isTouchScreen: vx,
-           openInGameMenuName: ox,
-           deathScreenShown: cx
-         } = (0, ux.j)(["isTouchScreen", "openInGameMenuName", "deathScreenShown"]), px = null !== ox && "inventory" !== ox, hx = (0, bE.d)(), jx = function(xx, Ex, Hx) {
-           return xx && !Ex && !Hx
-         }(cx, hx, (0, AE.j)()), Yx = function(xx) {
- ... (39 more removed lines; see GitHub link above)
+ 
+     function io(pp) {
+       var op, gp, Tp, bp, qp;
+       let {
+         maps: dp,
+         myVoteWeight: Rp,
+         votes: Jp,
+         imageDir: Lp,
+         mutationLabel: kp,
+         className: Mp,
+         mapAdd: Xp
+       } = pp;
+       const {
+         t: mp
+       } = (0, Fp.D)(), Wp = Rp > 1, Gp = (0, Ip.f)(), wp = !Wp && Gp, [Hp, hp] = (0, Zp.useState)(null), tp = (0, rp.h)(yp.b, Jp.getView()), {
+         isTouchScreen: Kp,
+ ... (38 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1959` → after: `L976-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L976-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L976-L1004) · [Before (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1959)

```diff
-         }));
+         }), [pp, op]), gp
+       }(Hp, Kp), ro = function() {
+         const pp = !1,
+           [op, gp] = (0, Zp.useState)(!0 === xp);
+         return (0, Zp.useEffect)((() => {
+           let pp = !0;
+           return (0, cp.i)(sp.t, {
+             maxAgeMs: Yp
+           }).catch((() => null)).then((op => {
+             xp = null !== op && void 0 !== op ? op : xp, pp && gp(!0 === xp)
+           })), () => {
+             pp = !1
+           }
+         }), [pp]), op
+       }(), Vo = Ep(Xp, Jp, Lp, ro), vo = Qp(), So = ro && null !== vo && (null !== Vo.maps || Vo.adding);
+       ! function(pp) {
+ ... (13 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1976-L1986` → after: `L1007-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1007-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1007-L1014) · [Before (L1976-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1976-L1986)

```diff
-           const xx = Qx.current;
-           if (null === xx || void 0 === xx || !xx.setHovered) return (0, Tx.jsx)("div", {
-             className: Bx()("HotBarContainer", {
-               Touch: vx,
-               KeysAbove: Sx
-             }),
-             children: (0, Tx.jsx)("div", {
-               className: "HotBar"
-             })
-           });
-           Xx = xx.draggedInfo, qx = xx.specialItemInfo, gx = xx.setHovered, Vx = xx.pointerDown, Ix = xx.pointerUp, Fx = xx.variation, lx = null !== (yx = xx.craftFlyAnims) && void 0 !== yx ? yx : []
+           pp.isTrusted && "mouse" === pp.pointerType && pp.target === (null === (op = (0, Vp.N)().gameRender()) || void 0 === op ? void 0 : op.canvas) && Co() && Jp.setHidden(!0)
+         };
+         return window.addEventListener("pointerdown", pp, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("pointerdown", pp, {
+             capture: !0
+           })
```

#### 111. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1988-L2042` → after: `L1016-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1016-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1016-L1044) · [Before (L1988-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L1988-L2042)

```diff
-         return (0, Tx.jsxs)("div", {
-           className: Bx()("HotBarContainer", {
-             Touch: vx,
-             PopupOpen: vx && px,
-             KeysAbove: Sx
-           }),
-           children: [(0, Tx.jsxs)("div", {
-             className: Bx()("HotBar", {
-               HoverDisabled: nx
-             }),
-             children: [vx && (0, Tx.jsx)(nE, {
-               useFullInventory: Hx,
-               inventoryOpen: hx,
-               bagHidden: jx
-             }), !vx && (0, Tx.jsxs)(Tx.Fragment, {
-               children: [(0, Tx.jsx)("div", {
- ... (39 more removed lines; see GitHub link above)
+       }), [Ao, Jp]);
+       const yo = wp && !Np;
+       (0, Zp.useEffect)((() => {
+         yo && (0, lp.f)()
+       }), [yo]);
+       const so = null !== (op = null !== (gp = tp.pending) && void 0 !== gp ? gp : null === (Tp = dp.find((pp => pp[6]))) || void 0 === Tp ? void 0 : Tp[0]) && void 0 !== op ? op : null,
+         Jo = null !== (bp = null === (qp = dp.find((pp => pp[0] === so))) || void 0 === qp ? void 0 : qp[1]) && void 0 !== bp ? bp : null;
+       return Np ? null : tp.hidden ? (0, Pp.jsx)(Dp.f, {
+         children: (0, Pp.jsxs)(jp.b, {
+           as: "button",
+           level: 3,
+           surface: "hud",
+           type: "button",
+           className: "MapVoteChip",
+           "data-over-keys": "",
+           ...(0, Ap.h)((() => {
+ ... (13 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2044-L2045` → after: `L1046-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1046-L1047) · [Before (L2044-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L2044-L2045)

```diff
-           }), (0, Tx.jsx)(rE, {
-             slotIdx: tx
+           }), (0, Pp.jsx)(ap.e, {
+             name: "angle-up"
```

#### 113. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2048-L2068` → after: `L1050-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1050-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1050-L1060) · [Before (L2048-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L2048-L2068)

```diff
-       })),
-       nE = (0, rx.memo)((function(xx) {
-         let {
-           useFullInventory: Ex,
-           inventoryOpen: Hx,
-           bagHidden: Kx
-         } = xx;
-         const vx = (0, ax.f)("maxAuraLevel"),
-           ox = (0, rx.useRef)(null),
-           fx = (0, mx.j)(),
-           cx = (0, ex.d)() && !fx;
-         return function(xx, Ex, Hx) {
-           (0, rx.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", Ex), Px.l.ap(pE.c), () => {
-             document.documentElement.classList.remove("TouchHotbarHasShop")
-           })), [Ex]), (0, rx.useLayoutEffect)((() => {
-             const Ex = xx.current.closest(".BottomMiddleElements");
- ... (5 more removed lines; see GitHub link above)
+       }) : (0, Pp.jsx)("div", {
+         className: zp()("MapVoteOverlay", {
+           Touch: Kp
+         }),
+         style: null === io ? void 0 : {
+           top: io.top,
+           height: io.bottom - io.top
+         },
+         children: (0, Pp.jsxs)(jp.b, {
+           level: 3,
+           surface: "hud",
```

#### 114. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2070-L2072` → after: `L1062-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1062-L1063) · [Before (L2070-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L2070-L2072)

```diff
-           className: Bx()("TouchInventoryKeys", {
-             NoAuraBar: 0 === vx,
-             InventoryOpen: Hx
+           className: zp()("MapVoteStrip", Mp, {
+             Touch: Kp
```

#### 115. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2074-L2075` → after: `L1065-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1065-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1065-L1107) · [Before (L2074-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L2074-L2075)

```diff
-           children: [(0, Tx.jsx)(wE, {
-             touchKey: !0
+           children: [(0, Pp.jsxs)("div", {
+             className: "MapVoteHeader",
+             children: [(0, Pp.jsx)("span", {
+               className: "MapVoteTitle",
+               children: mp("clientGameLobby:voteTitle")
+             }), (0, Pp.jsx)("span", {
+               className: "MapVoteHint",
+               children: mp("clientGameLobby:voteHint")
+             }), wp && (0, Pp.jsx)(Bp.d, {
+               title: mp("hyperMapVote:popupTitle"),
+               compact: !0,
+               analyticsClick: {
+                 id: "map_vote.get_hyper",
+                 value: "strip"
+               },
+               touchPressOn: "pointerup",
+ ... (27 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2077-L2084` → after: `L1109-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1109-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1109-L1125) · [Before (L2077-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L2077-L2084)

```diff
-             className: Bx()("TouchInventoryKey BagKey", {
-               Hidden: !Ex,
-               HiddenByDeathScreen: Kx
-             }),
-             ...GE.g,
-             children: (0, Tx.jsx)(XE, {
-               touchKey: !0
-             })
+             className: "MapVoteCards",
+             hidden: Vo.pickerOpen,
+             style: {
+               "--map-cards": dp.length
+             },
+             children: dp.map(((pp, op) => (0, Pp.jsx)(Uo, {
+               map: pp,
+               chance: (0, Op.p)(dp, op),
+               mine: so === pp[0],
+               onVote: pp => {
+                 Jp.vote(pp), Co()
+               },
+               showHeads: !Kp,
+               imageDir: Lp,
+               mutationLabel: kp(pp[3]),
+               addShown: ro
+ ... (1 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2087-L2127` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1128) · [Before (L2087-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L2087-L2127)

```diff
-       })),
-       wE = (0, rx.memo)((function(xx) {
-         var Ex, Hx;
-         let {
-           touchKey: Kx = !1,
-           holdingItem: rx = !1
-         } = xx;
-         const vx = (0, ex.d)(),
-           ox = (0, mx.j)(),
-           fx = (0, uE.g)(),
-           cx = Kx && null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.opens) && void 0 !== Ex ? Ex : null;
-         return (0, Tx.jsx)("div", {
-           className: Kx ? Bx()("TouchInventoryKey ShopKey", {
-             Hidden: !vx || ox,
-             ShopKeyGlow: null !== cx
-           }) : Bx()("HotBarItem ButtonHotBarItem", {
- ... (25 more removed lines; see GitHub link above)
+       })
```

#### 118. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2135` → after: `L1133-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1133-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1133-L1140) · [Before (L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L2135)

```diff
-         touchKey: Ex = !1
+         map: op,
+         chance: gp,
+         mine: Tp,
+         onVote: Op,
+         showHeads: Dp,
+         imageDir: Bp,
+         mutationLabel: Ip,
+         addShown: lp
```

#### 119. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2584-L24304` → after: `L1144-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1144-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1144-L1215) · [Before (L2584-L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L2584-L24304)

```diff
-       } = (0, tx.J)(), {
-         isTouchScreen: Ex,
-         isChatFoldedByPostMatch: Hx
-       } = (0, ux.j)(["isTouchScreen", "isChatFoldedByPostMatch"]), Kx = (0, bE.d)(), vx = Ex && Kx, ox = (0, Cx.z)(), [px, hx] = (0, rx.useState)(!1), Px = (0, rx.useRef)(px), jx = (0, rx.useRef)(null), {
-         messages: Sx,
-         reportedPlayers: dx,
-         channel: Gx
-       } = (0, sE.l)(), ax = (0, rx.useRef)(0), Rx = (0, rx.useRef)(""), Ax = (0, rx.useRef)(null);
-       var bx;
-       bx = Ax, (0, rx.useEffect)((() => {
-         if (!(0, OE.isIOS)()) return;
-         const xx = bx.current;
-         let Ex = null;
-         const Hx = Hx => {
-             const Kx = Hx.changedTouches[0];
-             Ex = "none" === getComputedStyle(xx).pointerEvents ? {
- ... (21705 more removed lines; see GitHub link above)
+       } = (0, Fp.D)(), [Cp, ip, Up, , rp, , , dp, Vp, vp] = op, [Sp, Rp] = (0, Zp.useState)(!1);
+       return (0, Pp.jsxs)(jp.b, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: zp()("MapVoteCard", {
+           Mine: Tp
+         }),
+         "aria-pressed": Tp,
+         ...(0, Ap.h)((() => {
+           Tp || Op(Cp)
+         }), "pointerup"),
+         children: [(0, Pp.jsxs)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== Vp && (0, Pp.jsx)(bp.e, {
+ ... (56 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24308-L24310` → after: `L1219-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1219-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1219-L1232) · [Before (L24308-L24310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24308-L24310)

```diff
-       return px = xx, Kx.l.ap(Tx), () => {
-         px === xx && (px = null, Kx.l.ap(Tx))
-       }
+       let {
+         voters: op
+       } = pp;
+       const gp = (0, Rp.i)("players");
+       return (0, Pp.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: op.slice(0, qo).map((pp => {
+           var op;
+           const Zp = null === (op = gp.byId[pp]) || void 0 === op ? void 0 : op.cosmetics;
+           return Zp && (0, Pp.jsx)(qp.d, {
+             cosmetics: Zp
+           }, pp)
+         }))
+       })
```

#### 121. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24313` → after: `L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1235) · [Before (L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24313)

```diff
-   40455: (xx, Ex, Hx) => {
+   65349: (pp, op, gp) => {
```

#### 122. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24318` → after: `L1238-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1238-L1239) · [Before (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24318)

```diff
-       l: () => cx
+       e: () => Cp,
+       h: () => qp
```

#### 123. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24320-L24325` → after: `L1241-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1241-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1241-L1250) · [Before (L24320-L24325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24320-L24325)

```diff
-     let Kx = 0;
-     const rx = new Set;
- 
-     function vx() {
-       for (const xx of [...rx]) xx()
-     }
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1875),
+       Op = gp(1607),
+       Dp = gp(1954),
+       ap = gp(6654),
+       Bp = gp(7539),
+       Ip = gp(4273),
+       lp = gp(65353),
+       bp = gp(1620);
```

#### 124. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24328-L24344` → after: `L1253-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1253-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1253-L1297) · [Before (L24328-L24344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24328-L24344)

```diff
-       let Ex = !0;
-       Kx++, 1 === Kx && vx();
-       const Hx = () => {
-         Ex && (Ex = !1, null === xx || void 0 === xx || xx.removeEventListener("abort", Hx), Kx--, 0 === Kx && vx())
-       };
-       return null !== xx && void 0 !== xx && xx.aborted ? Hx() : null === xx || void 0 === xx || xx.addEventListener("abort", Hx, {
-         once: !0
-       }), Hx
-     }
- 
-     function ox(xx, Ex) {
-       const Hx = Bx(Ex);
-       return xx.then(Hx, Hx), xx
-     }
- 
-     function fx() {
- ... (1 more removed lines; see GitHub link above)
+       let {
+         titleId: op,
+         title: gp,
+         meta: Zp,
+         leading: Bp,
+         className: lp,
+         children: jp,
+         footer: qp
+       } = pp;
+       return (0, bp.jsx)(ap.c, {
+         close: Ip.p,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, bp.jsxs)(Op.b, {
+           as: "section",
+           level: 3,
+ ... (29 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24348-L24381` → after: `L1301-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1301-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1301-L1329) · [Before (L24348-L24381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24348-L24381)

```diff
-       return rx.add(xx), () => {
-         rx.delete(xx)
-       }
-     }
-   },
-   40256: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => rx,
-       i: () => vx
-     });
-     var Kx = Hx(76);
-     class rx {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(xx) {
- ... (18 more removed lines; see GitHub link above)
+       let {
+         columns: op,
+         teamStyle: gp,
+         rows: Zp,
+         getRowKey: zp,
+         renderRow: Dp,
+         className: ap,
+         card: Ip = !1
+       } = pp;
+       const lp = (0, bp.jsx)(Bp.b, {
+         className: Tp()("MatchBoardTable", {
+           Team: void 0 !== gp
+         }),
+         columns: op,
+         rows: Zp,
+         getRowKey: zp,
+ ... (13 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24385-L24388` → after: `L1333-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1333-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1333-L1365) · [Before (L24385-L24388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24385-L24388)

```diff
-       const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
-       return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
-         Hx(xx.get())
-       })))), [xx]), Ex
+       let {
+         playerId: op,
+         name: gp,
+         mine: Zp,
+         dead: zp,
+         values: Op,
+         lead: Dp,
+         note: ap,
+         style: Bp
+       } = pp;
+       return (0, bp.jsxs)("tr", {
+         className: Tp()({
+           Mine: Zp,
+           Dead: zp
+         }),
+         style: Bp,
+ ... (17 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24391` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1368) · [Before (L24391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24391)

```diff
-   39834: (xx, Ex, Hx) => {
+   65424: (pp, op, gp) => {
```

#### 128. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24393-L24396` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1370) · [Before (L24393-L24396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24393-L24396)

```diff
-       c: () => Rx,
-       d: () => nx,
-       e: () => wx,
-       i: () => Dx
+       d: () => Bp
```

#### 129. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24398-L24435` → after: `L1372-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1372-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1372-L1377) · [Before (L24398-L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24398-L24435)

```diff
-     var Kx = Hx(39843),
-       rx = Hx(9394),
-       vx = Hx(9481),
-       Bx = Hx(39848),
-       ox = Hx(39856),
-       fx = Hx(39862),
-       cx = Hx(9805),
-       Tx = Hx(9933),
-       px = Hx(39868),
-       hx = Hx(10141),
-       Px = Hx(9240),
-       Zx = Hx(10388),
-       jx = Hx(39871),
-       Yx = Hx(39879),
-       Sx = Hx(10410),
-       dx = Hx(39885),
- ... (22 more removed lines; see GitHub link above)
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1875),
+       Op = gp(1620);
+     const Dp = 19,
+       ap = 2 * Math.PI * Dp;
```

#### 130. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24438-L24452` → after: `L1380-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1380-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1380-L1409) · [Before (L24438-L24452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24438-L24452)

```diff
-       return `team-${xx.iconName}`
-     }
-     const Ax = new Map;
-     for (const [Fx, Xx] of Object.entries(ax)) {
-       const xx = tx(Xx),
-         Ex = ux.A[Fx];
-       Ex && Ax.set(Ex.toLowerCase(), {
-         icon: xx,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
+       let {
+         secondsLeft: op,
+         totalSeconds: gp,
+         done: Zp,
+         className: Bp
+       } = pp;
+       const Ip = gp > 0 ? Math.min(1, op / gp) : 0;
+       return (0, Op.jsxs)("div", {
+         className: Tp()("MatchCountdownRing", Bp),
+         children: [(0, Op.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, Op.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: Dp
+ ... (14 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24476` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1413) · [Before (L24476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24476)

```diff
-   37319: (xx, Ex, Hx) => {
+   65422: (pp, op, gp) => {
```

#### 132. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24478-L24491` → after: `L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1415) · [Before (L24478-L24491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24478-L24491)

```diff
-       B: () => gx,
-       D: () => yx,
-       d: () => fx,
-       e: () => wx,
-       f: () => ox,
-       j: () => qx,
-       l: () => Qx,
-       o: () => Rx,
-       p: () => Xx,
-       q: () => Fx,
-       r: () => bx,
-       v: () => Vx,
-       x: () => Ix,
-       y: () => lx
+       c: () => ap
```

#### 133. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24493-L24631` → after: `L1417-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1417-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1417-L1421) · [Before (L24493-L24631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24493-L24631)

```diff
-     var Kx = Hx(42);
-     const rx = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       vx = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       Bx = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       ox = vx.filter((xx => "docsButton" !== xx)),
-       fx = Bx.filter((xx => "aiHelperButton" !== xx)),
-       cx = "codeEditorTutorials",
-       Tx = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       px = {
-         welcome: "welcomeComplete",
- ... (123 more removed lines; see GitHub link above)
+     var Zp = gp(1875),
+       Tp = gp(1607),
+       zp = gp(65424),
+       Op = gp(65353),
+       Dp = gp(1620);
```

#### 134. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24634-L24636` → after: `L1424-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1424-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1424-L1462) · [Before (L24634-L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24634-L24636)

```diff
-       return dx.add(xx), () => {
-         dx.delete(xx)
-       }
+       let {
+         killerId: op,
+         eyebrow: gp,
+         title: ap,
+         detail: Bp,
+         state: Ip
+       } = pp;
+       return (0, Dp.jsxs)(Tp.b, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== op && (0, Dp.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, Dp.jsx)(Op.c, {
+             playerId: op
+           })
+ ... (23 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24639` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1465) · [Before (L24639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24639)

```diff
-   39773: (xx, Ex, Hx) => {
+   65353: (pp, op, gp) => {
```

#### 136. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24641` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1467) · [Before (L24641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24641)

```diff
-       d: () => Gx,
+       c: () => bp,
```

#### 137. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24643` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1469-L1470) · [Before (L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24643)

```diff
-       h: () => Yx,
+       g: () => Cp,
+       j: () => jp,
```

#### 138. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24645-L24649` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1472) · [Before (L24645-L24649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24645-L24649)

```diff
-       p: () => Px,
-       s: () => ux,
-       t: () => Sx,
-       w: () => dx,
-       y: () => jx
+       n: () => lp
```

#### 139. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24651-L24667` → after: `L1474-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1474-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1474-L1481) · [Before (L24651-L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24651-L24667)

```diff
-     var Kx = Hx(6579);
-     const rx = 30,
-       vx = 4;
-     let Bx = 0,
-       ox = [],
-       fx = !1,
-       cx = !1,
-       Tx = Number.NEGATIVE_INFINITY,
-       px = [];
- 
-     function hx() {
-       0 === Bx && (fx = !1, cx = !1), Bx++;
-       let xx = !1;
-       return () => {
-         xx || (xx = !0, Bx--)
-       }
- ... (1 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(2670),
+       Dp = gp(4191),
+       ap = gp(1607),
+       Bp = gp(1591),
+       Ip = gp(1620);
```

#### 140. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24670-L24678` → after: `L1484-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1484-L1485) · [Before (L24670-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24670-L24678)

```diff
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rx;
-       Bx + ox.length === 0 && (fx = !1);
-       const Ex = {
-         fps: xx
-       };
-       return ox.push(Ex), () => {
-         const xx = ox.indexOf(Ex);
-         xx >= 0 && ox.splice(xx, 1)
-       }
+       const pp = (0, Op.i)("hiddenPlayerNames");
+       return (0, Zp.useCallback)((op => "" === op ? "" : (0, Bp.d)(op, pp)), [pp])
```

#### 141. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24682` → after: `L1489-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1489-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1489-L1496) · [Before (L24682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24682)

```diff
-       xx && (cx = !0)
+       var op;
+       let {
+         playerId: gp
+       } = pp;
+       const Zp = null === (op = (0, Op.i)("players").byId[gp]) || void 0 === op ? void 0 : op.cosmetics;
+       return (0, Ip.jsx)(Dp.d, {
+         cosmetics: null !== Zp && void 0 !== Zp ? Zp : {}
+       })
```

#### 142. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24686-L24690` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1500) · [Before (L24686-L24690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24686-L24690)

```diff
-       return cx
-     }
- 
-     function Yx(xx) {
-       fx = xx
+       return (0, Op.h)("players", (pp => pp.localId))
```

#### 143. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24694` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1504) · [Before (L24694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24694)

```diff
-       return Bx > 0
+       return (0, Op.h)("connectedGame", (pp => pp.replay))
```

#### 144. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24698` → after: `L1508-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1508-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1508-L1528) · [Before (L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24698)

```diff
-       return (0, Kx.b)(xx), !(Bx + ox.length > 0 && (fx || xx - Tx < 1e3 / Math.min(Bx > 0 ? rx : 1 / 0, ...ox.map((xx => xx.fps))) - vx)) && (Tx = xx, !0)
+       let {
+         icon: op,
+         value: gp,
+         label: Zp,
+         gold: Tp = !1,
+         surface: Op
+       } = pp;
+       return (0, Ip.jsxs)(ap.b, {
+         level: 2,
+         surface: Op,
+         className: "MatchStat",
+         children: [(0, Ip.jsxs)("b", {
+           className: zp()("FullyFancyText", {
+             Gold: Tp
+           }),
+           children: [op, gp]
+ ... (5 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24702-L24715` → after: `L1532-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1532-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1532-L1538) · [Before (L24702-L24715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24702-L24715)

```diff
-       return px.push(xx), () => {
-         px = px.filter((Ex => Ex !== xx))
-       }
-     }
- 
-     function ux() {
-       if (0 === px.length) return;
-       const xx = px;
-       px = [];
-       for (const Hx of xx) try {
-         Hx()
-       } catch (Ex) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Ex)
-       }
+       let {
+         children: op
+       } = pp;
+       return (0, Ip.jsx)("div", {
+         className: "MatchResultsTitle FullyFancyText",
+         children: op
+       })
```

#### 146. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24718-L24721` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1541) · [Before (L24718-L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24718-L24721)

```diff
-   40159: (xx, Ex, Hx) => {
-     function Kx(xx) {
-       return "fetch" === xx || "timeout" === xx || "integrity" === xx ? "download" : "browser"
-     }
+   65417: (pp, op, gp) => {
```

#### 147. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24723-L24730` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1543) · [Before (L24723-L24730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24723-L24730)

```diff
-       d: () => rx,
-       h: () => fx,
-       i: () => Tx,
-       l: () => ox,
-       m: () => Bx,
-       o: () => cx,
-       s: () => Kx,
-       w: () => vx
+       e: () => zp
```

#### 148. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24732-L24767` → after: `L1545-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1545-L1546) · [Before (L24732-L24767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24732-L24767)

```diff
-     const rx = "https://discord.gg/playbloxd";
- 
-     function vx(xx, Ex) {
-       return "download" === xx ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === xx || "noContext" === xx || "graphicsLost" === xx ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${xx}Title`,
-         help: `wasmUnsupported:${xx}Help${Ex?"App":""}`,
-         helpValues: {},
- ... (20 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(4273);
```

#### 149. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24770-L24818` → after: `L1549-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1549-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1549-L1555) · [Before (L24770-L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24770-L24818)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${xx}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
-     }
- 
-     function fx(xx, Ex) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Ex ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
- ... (33 more removed lines; see GitHub link above)
+       (0, Zp.useEffect)((() => {
+         if (!pp) return;
+         const op = (0, Tp.J)(Tp.E);
+         return () => {
+           op(), (0, Tp.l)()
+         }
+       }), [pp])
```

#### 150. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24821` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1558) · [Before (L24821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24821)

```diff
-   39890: (xx, Ex, Hx) => {
+   65410: (pp, op, gp) => {
```

#### 151. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24823-L24836` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1560-L1561) · [Before (L24823-L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24823-L24836)

```diff
-       C: () => px,
-       G: () => Yx,
-       K: () => Sx,
-       M: () => dx,
-       Q: () => ux,
-       e: () => rx,
-       g: () => Zx,
-       i: () => Bx,
-       l: () => jx,
-       n: () => Gx,
-       r: () => hx,
-       v: () => ax,
-       w: () => vx,
-       z: () => Tx
+       b: () => zp,
+       d: () => Op
```

#### 152. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24838-L24869` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1563-L1564) · [Before (L24838-L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24838-L24869)

```diff
-     var Kx = Hx(2391);
-     const rx = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (16 more removed lines; see GitHub link above)
+     var Zp = gp(64);
+     const Tp = 3e3;
```

#### 153. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24872-L24907` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1567) · [Before (L24872-L24907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24872-L24907)

```diff
-       return {
-         width: Math.min(xx, cx) - 2 * fx,
-         height: Math.min(Ex, cx) - 2 * fx
-       }
-     }
- 
-     function px(xx, Ex, Hx) {
-       const Kx = Tx(xx, Ex),
-         {
-           numLines: vx,
-           charsPerLine: Bx
-         } = rx[Hx];
-       return {
-         numLines: Math.max(1, Math.floor(vx / ox * Kx.height)),
-         charsPerLine: Math.max(1, Math.floor(Bx * Kx.width))
-       }
- ... (20 more removed lines; see GitHub link above)
+       return pp >= op - Tp
```

#### 154. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24914-L24916` → after: `L1571-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1571-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1571-L1579) · [Before (L24914-L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24914-L24916)

```diff
-       const Hx = Math.max(0, dx - Ex),
-         Kx = Math.min(Yx, Hx);
-       return xx.slice(0, Kx)
+       var gp;
+       const Tp = (0, Zp.useRef)(performance.now()),
+         Op = (0, Zp.useRef)(op);
+       !op && Op.current && (Tp.current = performance.now()), Op.current = op;
+       const Dp = (0, Zp.useRef)(null);
+       return pp && zp(pp.at, Tp.current) && (Dp.current = {
+         diedAt: Tp.current,
+         wire: pp.wire
+       }), (null === (gp = Dp.current) || void 0 === gp ? void 0 : gp.diedAt) === Tp.current ? Dp.current.wire : null
```

#### 155. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24919-L24933` → after: `L1588-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1588-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1588-L1590) · [Before (L24919-L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24919-L24933)

```diff
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       iB: {
-         numLines: 1,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       nameTag: {
-         numLines: 1,
-         charsPerLine: 13,
-         uiFontSize: 4.6
-       }
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
```

#### 156. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24937-L24961` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1594) · [Before (L24937-L24961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24937-L24961)

```diff
-       const {
-         numLines: Hx,
-         charsPerLine: Kx
-       } = ux[Ex];
-       return Rx(xx, Hx, Kx, !1)
-     }
- 
-     function Rx(xx, Ex, Hx, Kx, rx) {
-       (rx || Kx) && (xx = xx.slice(0, null !== rx && void 0 !== rx ? rx : Ex * Hx));
-       const vx = xx.split("\n");
-       if (vx.length > Ex && vx.splice(Ex, vx.length - Ex), !Kx)
-         for (let Bx = 0; Bx < vx.length; Bx++) {
-           const xx = vx[Bx];
-           xx.length > Hx && (vx[Bx] = xx.substring(0, Hx), vx.length < Ex && vx.splice(Bx + 1, 0, xx.substring(Hx)))
-         }
-       return vx.join("\n")
- ... (9 more removed lines; see GitHub link above)
+       (0, Zp.d)(null === op ? null : pp, op, Tp)
```

#### 157. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24968` → after: `L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1597) · [Before (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24968)

```diff
-   40844: (xx, Ex, Hx) => {
+   65391: (pp, op, gp) => {
```

#### 158. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24970-L24971` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1599) · [Before (L24970-L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24970-L24971)

```diff
-       b: () => fx,
-       f: () => ox
+       d: () => Dp
```

#### 159. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L24973-L25055` → after: `L1601-L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1601-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1601-L1604) · [Before (L24973-L25055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L24973-L25055)

```diff
-     const Kx = {
-         files: {
-           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
-           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
-         },
-         dependencies: [],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
-       },
-       rx = {
-         files: {
-           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
-         },
-         dependencies: ["helpers"],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
- ... (67 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(38592),
+       zp = gp(20),
+       Op = gp(2348);
```

#### 160. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25057-L25067` → after: `L1606-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1606-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1606-L1637) · [Before (L25057-L25067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25057-L25067)

```diff
-     function fx(xx) {
-       const Ex = [],
-         Hx = new Set,
-         Kx = xx => {
-           if (Hx.has(xx)) return;
-           const rx = ox[xx];
-           if (rx) {
-             Hx.add(xx);
-             for (const xx of rx.dependencies) Kx(xx);
-             Ex.push(xx)
-           }
+     function Dp(pp, op, gp, Dp) {
+       const ap = (0, Zp.useRef)(Dp);
+       ap.current = Dp, (0, Zp.useLayoutEffect)((() => {
+         if (!pp) return;
+         const {
+           offsetVar: op,
+           gapRem: Zp,
+           find: Dp,
+           watch: Bp
+         } = gp, Ip = pp => {
+           const gp = null === pp ? "" : `${pp}px`;
+           document.body.style.getPropertyValue(op) !== gp && (document.body.style.setProperty(op, gp), zp.e.Zl(Tp.e))
+         }, lp = new ResizeObserver((() => {
+           jp()
+         }));
+         lp.observe(pp);
+ ... (16 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25069-L25070` → after: `L1639-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1639-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1639-L1645) · [Before (L25069-L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25069-L25070)

```diff
-       for (const rx of xx) Kx(rx);
-       return Ex
+         jp(), window.addEventListener("resize", jp);
+         const qp = setInterval(jp, Tp.d);
+         return () => {
+           var pp;
+           clearInterval(qp), lp.disconnect(), window.removeEventListener("resize", jp), Ip(null), null === (pp = ap.current) || void 0 === pp || pp.call(ap, null)
+         }
+       }), [pp, op, gp])
```

#### 162. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25073` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1648) · [Before (L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25073)

```diff
-   40851: (xx, Ex, Hx) => {
+   65402: (pp, op, gp) => {
```

#### 163. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25075-L25083` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1650) · [Before (L25075-L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25075-L25083)

```diff
-       e: () => fx,
-       h: () => ox,
-       j: () => Bx,
-       k: () => vx,
-       n: () => cx,
-       o: () => Tx,
-       r: () => Zx,
-       u: () => Px,
-       v: () => hx
+       e: () => Tp
```

#### 164. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25085-L25116` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1652) · [Before (L25085-L25116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25085-L25116)

```diff
-     var Kx = Hx(759);
-     const rx = ["quickjs", "ses"];
- 
-     function vx(xx) {
-       return rx.includes(xx)
-     }
- 
-     function Bx(xx) {
-       return xx === Kx.e || xx === Kx.h
-     }
- 
-     function ox(xx, Ex) {
-       return xx === Kx.e && Ex === Kx.h || xx === Kx.h && Ex === Kx.e
-     }
- 
-     function fx(xx) {
- ... (16 more removed lines; see GitHub link above)
+     var Zp = gp(64);
```

#### 165. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25119` → after: `L1655-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1655-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1655-L1663) · [Before (L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25119)

```diff
-       return `${px}${xx}`
+       const [op, gp] = (0, Zp.useReducer)((pp => pp + 1), 0);
+       (0, Zp.useEffect)((() => {
+         const op = pp - performance.now();
+         if (0 === pp || op <= 0) return;
+         const Zp = window.setTimeout(gp, Math.ceil(op));
+         return () => {
+           window.clearTimeout(Zp)
+         }
+       }), [pp, op])
```

#### 166. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25121-L25123` → after: `L1665-L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1665-L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1665-L1694) · [Before (L25121-L25123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25121-L25123)

```diff
- 
-     function Px(xx, Ex) {
-       return `/node_modules/@plugins/${xx}/${Ex}`
+   },
+   41109: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Tp,
+       e: () => zp
+     });
+     var Zp = gp(64);
+     class Tp {
+       constructor() {
+         this.value = null, this.listeners = new Set
+       }
+       set(pp) {
+         if (pp !== this.value) {
+           this.value = pp;
+           for (const pp of this.listeners) pp()
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25127-L25131` → after: `L1698-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1698-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1698-L1701) · [Before (L25127-L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25127-L25131)

```diff
-       if (!xx.startsWith(px)) return null;
-       const Ex = xx.slice(px.length);
-       return function(xx) {
-         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(xx)
-       }(Ex) ? Ex : null
+       const [op, gp] = (0, Zp.useState)((() => pp.get()));
+       return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
+         gp(pp.get())
+       })))), [pp]), op
```

#### 168. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25134` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1704) · [Before (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25134)

```diff
-   40860: (xx, Ex, Hx) => {
+   65346: (pp, op, gp) => {
```

#### 169. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25136-L25137` → after: `L1706-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1706-L1707) · [Before (L25136-L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25136-L25137)

```diff
-       c: () => ox,
-       g: () => rx,
+       d: () => Dp,
+       e: () => zp,
```

#### 170. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25139-L25140` → after: `L1709-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1709-L1710) · [Before (L25139-L25140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25139-L25140)

```diff
-       i: () => fx,
-       j: () => vx
+       l: () => Zp,
+       p: () => Tp
```

#### 171. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25142-L25145` → after: `L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1712) · [Before (L25142-L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25142-L25145)

```diff
-     var Kx = Hx(4021);
-     const rx = 5,
-       vx = "[SCHEMATIC]",
-       Bx = 1024e4;
+     const Zp = "lobbyMapVote";
```

#### 172. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25147-L25152` → after: `L1714-L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1714-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1714-L1716) · [Before (L25147-L25152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25147-L25152)

```diff
-     function ox(xx) {
-       return xx.endsWith(".bloxdschem") && (0, Kx.m)(xx.slice(0, -11) + ".ts") && xx.length <= 64
-     }
- 
-     function fx(xx) {
-       return Object.fromEntries(Object.keys(xx).map((xx => [xx, vx])))
+     function Tp(pp, op) {
+       const gp = pp.reduce(((pp, op) => pp + op[5]), 0);
+       return 0 === gp ? 0 === pp.length ? 0 : Math.round(100 / pp.length) : Math.round(pp[op][5] / gp * 100)
```

#### 173. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L25154-L25175` → after: `L1718-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1718-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/139.js#L1718-L1720) · [Before (L25154-L25175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/139.js#L25154-L25175)

```diff
-   },
-   40539: () => {},
-   12808: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
-   },
-   20860: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
-   },
-   22789: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
-   },
-   22797: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
-   },
-   22804: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
- ... (6 more removed lines; see GitHub link above)
+     const zp = "lobbyMapAdd",
+       Op = "lobbyMapAddShown",
+       Dp = "addMapToVote"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L2)

```diff
- export const ids = [140];
+ export const ids = [87, 140];
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   37189: (xx, Ex, Hx) => {
+   41750: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L6)

```diff
-       e: () => fx
+       e: () => rp,
+       i: () => Sp,
+       k: () => vp,
+       m: () => Up,
+       n: () => Vp
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L8-L12` → after: `L12-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L12-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L12-L139) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L8-L12)

```diff
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(76),
-       Bx = Hx(6476),
-       ox = Hx(1482);
+     var Zp = gp(64),
+       Tp = gp(79),
+       zp = gp(4036),
+       Op = gp(41355),
+       Dp = gp(11776),
+       ap = gp(2611),
+       Bp = gp(4821),
+       Ip = gp(1735),
+       lp = gp(18),
+       bp = gp(432),
+       jp = gp(1415),
+       qp = gp(1946),
+       Cp = gp(11783),
+       ip = (gp(41335), gp(1620));
+     const Up = Object.entries(zp.d),
+       rp = 3e4;
+ ... (112 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L16-L17` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L143) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L16-L17)

```diff
-         locked: Ex,
-         children: Hx
+         index: op
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L19-L29` → after: `L145-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L145-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L145-L164) · [Before (L19-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L19-L29)

```diff
-       const Kx = (0, vx.useRef)(null),
-         fx = (0, Bx.h)(Kx, "y");
-       return (0, ox.jsx)("div", {
-         ref: Kx,
-         className: rx()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: fx.before,
-           CreateCustomLobbyBodyMoreBelow: fx.after
-         }),
-         "data-pad-ignore": Ex || void 0,
-         children: Hx
-       })
+       const gp = Up[op];
+       if (void 0 === gp) return null;
+       const [, Zp] = gp;
+       return (0, Tp.createPortal)((0, ip.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, ip.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, ip.jsx)(Zp, {
+             className: "ChatMessageBackground",
+             simple: !0
+           }), (0, ip.jsx)("div", {
+             className: "TextFromServer",
+             children: (0, ip.jsx)("div", {
+               className: "IndividualText",
+               children: "Bloxd: gg"
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L32-L34` → after: `L167-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L167-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L167-L175) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L32-L34)

```diff
-   40376: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       showFirstWorldSetupV2Popup: () => Yx
+   41491: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => ip,
+       f: () => rp,
+       h: () => jp,
+       k: () => Vp,
+       m: () => bp,
+       n: () => dp,
+       q: () => Up
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L36-L49` → after: `L177-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L177-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L177-L192) · [Before (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L36-L49)

```diff
-     Hx(7314), Hx(37169);
-     var Kx = Hx(6524),
-       rx = Hx(76),
-       vx = Hx(2837),
-       Bx = Hx(1391),
-       ox = Hx(1662),
-       fx = Hx(37189),
-       cx = Hx(7323),
-       Tx = Hx(1772),
-       px = Hx(1505),
-       hx = Hx(2764),
-       Px = Hx(37183),
-       Zx = Hx(6521),
-       jx = Hx(1482);
+     var Zp = gp(38201),
+       Tp = gp(4273),
+       zp = gp(4281),
+       Op = gp(11654),
+       Dp = gp(1946),
+       ap = gp(41109),
+       Bp = gp(64),
+       Ip = gp(79),
+       lp = gp(1620);
+ 
+     function bp() {
+       var pp;
+       return (0, Dp.h)(Tp.c, (0, Tp.C)()), (0, lp.jsx)(lp.Fragment, {
+         children: null === (pp = (0, Tp.C)()) || void 0 === pp ? void 0 : pp.content
+       })
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L52-L64` → after: `L195-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L195-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L195-L226) · [Before (L52-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L52-L64)

```diff
-       const Ex = {
-         requested: !1,
-         closed: !1
-       };
-       ox.NotificationProvider.showCustomPopup({
-         body: Hx => (0, jx.jsx)(Sx, {
-           flow: Ex,
-           close: Hx,
-           ...xx
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           Ex.closed = !0, Ex.requested || (0, Zx.l)("none")
+       var op;
+       let {
+         show: gp
+       } = pp;
+       (0, Dp.h)(Tp.c, (0, Tp.C)());
+       const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
+       return (0, Bp.useEffect)((() => {
+         var pp;
+         gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
+       }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
+         showing: gp,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === ap || void 0 === ap ? void 0 : ap.content
+       })
+     }
+     const qp = new Map;
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L71-L76` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L237-L238) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L71-L76)

```diff
-         flow: Ex,
-         close: Hx,
-         onCreating: ox,
-         onCreated: Yx,
-         onFailedClosed: Sx,
-         join: dx
+         children: op,
+         placement: gp = "bottom"
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L79-L80` → after: `L289-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L289-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L289-L301) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L79-L80)

```diff
-         t: Gx
-       } = (0, Bx.J)(), [ux, ax] = (0, rx.useState)(Kx.A), [Rx, tx] = (0, rx.useState)(!1), [Ax, bx] = (0, rx.useState)(""), Qx = (0, hx.b)();
+         loadingOverlayVisible: pp,
+         menuStack: op
+       } = (0, qp.m)(["loadingOverlayVisible", "menuStack"]), gp = (0, Bp.c)();
+       return pp || op.length > 0 || gp
+     }
+ 
+     function Fp(pp, op, gp) {
+       const Tp = (0, Zp.useRef)(gp);
+       Tp.current = gp;
+       const zp = (0, Zp.useRef)({
+         card: pp,
+         ms: 0
+       });
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L82-L96` → after: `L303-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L303-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L303-L314) · [Before (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L82-L96)

```diff
-         (0, Zx.q)()
-       }), []);
-       const nx = xx => ({
-         isEnabled: () => ux.plugins[xx],
-         JQ: Ex => {
-           (0, Zx.m)({
-             plugin: xx,
-             enabled: Ex
-           }), ax({
-             ...ux,
-             plugins: {
-               ...ux.plugins,
-               [xx]: Ex
-             }
-           })
+         if (op || null === pp) return;
+         zp.current.card !== pp && (zp.current = {
+           card: pp,
+           ms: 0
+         });
+         const gp = zp.current,
+           Zp = performance.now(),
+           Op = setTimeout((() => {
+             Tp.current()
+           }), Sp - gp.ms);
+         return () => {
+           clearTimeout(Op), gp.ms += performance.now() - Zp
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L98` → after: `L316-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L316-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L316-L366) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L98)

```diff
-       });
+       }), [op, pp])
+     }
+     const Ap = (0, Zp.memo)((function() {
+       const {
+         isTouchScreen: pp
+       } = (0, qp.m)(["isTouchScreen"]), op = (0, ip.w)();
+       (0, Op.c)();
+       const gp = (0, ap.h)("showBasicMovementControls"),
+         [Tp, Bp] = (0, Zp.useState)("movement"),
+         lp = "movement" === Tp,
+         jp = op && !1 !== gp;
+       (0, Zp.useEffect)((() => {
+         "padActions" !== Tp || jp || Bp("done")
+       }), [Tp, jp]);
+       const Cp = Rp();
+       Fp("done" === Tp ? null : Tp, Cp, (() => {
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L100-L139` → after: `L368-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L368-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L368-L387) · [Before (L100-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L100-L139)

```diff
-         className: "CreateCustomLobby",
-         children: [(0, jx.jsx)(px.e, {
-           children: Gx("homePage:myWorld")
-         }), (0, jx.jsx)(fx.e, {
-           locked: Rx,
-           children: (0, jx.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, jx.jsx)(Px.d, {
-               value: ux.defaultGamemode,
-               onChange: xx => {
-                 (0, Kx.B)(xx) && xx !== ux.defaultGamemode && ((0, Zx.m)({
-                   defaultGamemode: xx
-                 }), ax({
-                   ...ux,
-                   defaultGamemode: xx
-                 }))
- ... (24 more removed lines; see GitHub link above)
+         className: "KeyControlDiv",
+         children: [(0, vp.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), pp && (0, vp.jsx)(Cp.c, {
+           noaAction: "forward"
+         }), !pp && (0, vp.jsxs)(vp.Fragment, {
+           children: [(0, vp.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, vp.jsx)(Cp.c, {
+               noaAction: "forward"
+             })
+           }), (0, vp.jsxs)("div", {
+             className: "WasdKeysBottomRow",
+             children: [(0, vp.jsx)(Cp.c, {
+               noaAction: "left"
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L185-L197` → after: `L400-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L400-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L400-L427) · [Before (L185-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L185-L197)

```diff
-       } = (0, Bx.J)(), rx = (xx.advancedMode ? cx.map((Ex => [Ex, xx.callbacks[Ex]])) : vx.l.map((Ex => [Ex, xx.callbacks[Ex]]))).map((xx => {
-         let [Hx, Kx] = xx;
-         return (0, fx.jsx)(px, {
-           plugin: Hx,
-           callbacks: Kx,
-           disabled: Ex
-         }, Hx)
-       }));
-       return Hx ? (0, fx.jsx)("div", {
-         className: "PluginsGrid",
-         children: rx
-       }) : (0, fx.jsxs)("div", {
-         className: "BloxdForm",
+       } = (0, dp.D)(), Zp = (0, ap.h)("useInventory");
+       return (0, vp.jsxs)("div", {
+         className: zp()("ControlsTutorialDiv", {
+           Covered: op
+         }),
+         children: [(0, vp.jsx)(Jp, {
+           header: gp("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, vp.jsx)(Jp, {
+           header: gp("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+         }), !1 !== Zp && (0, vp.jsx)(Jp, {
+           header: gp("controller:tutorialInventory"),
+           noaAction: "OpenInventory"
+         }), (0, vp.jsx)(Jp, {
+           header: gp("controller:tutorialPause"),
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L199-L203` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L429) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L199-L203)

```diff
-           className: "SectionTitle",
-           children: Kx("worldBuilder:pluginsSection")
-         }), (0, fx.jsx)(ox.b, {
-           level: 2,
-           className: "PluginsGrid SectionBody",
+           className: "KeyHeader",
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L211-L216` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L439) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L211-L216)

```diff
-         plugin: Ex,
-         callbacks: {
-           isEnabled: Hx,
-           JQ: Kx
-         },
-         disabled: vx
+         showingMovementControls: op
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L219-L250` → after: `L442-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L442-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L442-L480) · [Before (L219-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L219-L250)

```diff
-         t: cx
-       } = (0, Bx.J)(), Tx = Hx();
-       return (0, fx.jsxs)(ox.b, {
-         level: 2,
-         className: rx()("PluginCard", {
-           PluginCardEnabled: Tx,
-           PluginCardDisabledForm: vx
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": vx || void 0,
-         onClick: () => {
-           vx || Kx(!Tx)
-         },
-         children: [(0, fx.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, fx.jsx)("img", {
- ... (16 more removed lines; see GitHub link above)
+         isTouchScreen: gp
+       } = (0, qp.m)(["isTouchScreen"]), Tp = (0, ip.w)(), zp = (0, rp.c)("OpenShop"), [Op, Dp] = (0, Zp.useState)(!1), Bp = `SeenShopControls|${(0,jp.h)("connectedGame",(pp=>pp.gameNameWithVariation))}`, Cp = () => (!(0, ip.j)() || null !== (0, Up.e)("OpenShop")) && !bp.j.getItem … [truncated]
+         Dp(!1)
+       }), 7e3));
+       (0, Zp.useEffect)((() => {
+         let pp;
+         const op = Ip.e.subscribe("showShopTutorial", (() => {
+           Cp() && (pp = dp())
+         }));
+         return () => {
+           clearTimeout(pp), Ip.e.unsubscribe(op)
+         }
+       }), [op]);
+       const Vp = (0, Zp.useRef)();
+       return (0, ap.g)("currencyAmounts", (pp => {
+         if (Cp()) {
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L254-L270` → after: `L512-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L512-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L512-L539) · [Before (L254-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L254-L270)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       Px = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
- ... (1 more removed lines; see GitHub link above)
+       "aurora-cyan": Tp,
+       "aurora-green": zp,
+       "aurora-ridge": Op,
+       "aurora-violet": Dp,
+       "bee-comb": ap,
+       "candy-cane": Bp,
+       "halloween-bat-body": Ip,
+       "halloween-bat-wing": lp,
+       "halloween-bat-wing-right": bp,
+       "halloween-hills-far": jp,
+       "halloween-hills-near": qp,
+       "halloween-manor": Cp,
+       "halloween-manor-windows": ip,
+       "halloween-tree": Up,
+       "jingle-bell": rp,
+       "jingle-bow": dp,
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L272` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L541) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L272)

```diff
-   37183: (xx, Ex, Hx) => {
+   41281: (pp, op, gp) => {
```

#### 21. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L274-L275` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L543) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L274-L275)

```diff
-       d: () => Tx,
-       g: () => px
+       d: () => xi
```

#### 22. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L277-L278` → after: `L545-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L545-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L545-L548) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L277-L278)

```diff
-     var Kx = Hx(1475),
-       rx = (Hx(76), Hx(1311)),
+     gp(41279);
+     var Zp = gp(2470),
+       Tp = gp(64),
+       zp = gp(1396),
```

#### 23. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L280-L283` → after: `L550-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L550-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/140.js#L550-L805) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/140.js#L280-L283)

```diff
-       Bx = Hx(6524),
-       ox = Hx(452),
-       fx = Hx(1391),
-       cx = Hx(1482);
+       Dp = gp(3377),
+       ap = gp(1946),
+       Bp = gp(2552),
+       Ip = gp(1620);
+ 
+     function lp() {
+       const pp = 2e3,
+         [op, gp] = (0, Tp.useState)(null),
+         [Zp, zp] = (0, Tp.useState)(null),
+         lp = (0, Tp.useRef)(null);
+       (0, ap.f)("showBottomMessage", (op => {
+         let {
+           message: gp,
+           timeoutLength: Zp = pp,
+           type: Tp
+         } = op;
+ ... (240 more added lines; see GitHub link above)
```
