# Changed — Bundle Modifications Report (Part 054 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `54 / 127` (**382** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 053](part-053.md) · [Part 055 →](part-055.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 30. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L454-L480` → after: `L563-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L563-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L563-L603) · [Before (L454-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L454-L480)

```diff
-         const Me = new Map(le && je.wire ? je.wire[6].map(((ee, Qe) => {
-             let [le] = ee;
-             return [le, je.scheduleAt[Qe]]
-           })) : []),
-           [ae, Re] = ee[7];
-         this.set("hud", {
-           wire: ee,
-           scheduleAt: ee[6].map((ee => {
-             var Qe;
-             let [je, le] = ee;
-             return (0, He.c)(le, null !== (Qe = Me.get(je)) && void 0 !== Qe ? Qe : 0)
-           })),
-           shrinkAt: "scheduled" === ae ? (0, He.c)(Re, je.shrinkAt) : 0
-         })
-       }
-       receiveEvent(ee) {
- ... (11 more removed lines; see GitHub link above)
+       };
+     (0, bt.j)(Tt)
+   },
+   42979: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => kt,
+       f: () => mt
+     });
+     var Lt = ht(41340),
+       Rt = ht(41439),
+       At = ht(41342),
+       bt = ht(41356);
+     const Ut = "bloxdTextLodBias",
+       Gt = [{
+         name: Ut,
+         type: "float"
+ ... (25 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L492-L561` → after: `L630-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L630-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L630-L657) · [Before (L492-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L492-L561)

```diff
-     }
-     var ke = je(43325),
-       Oe = je(43327),
-       Xe = je(43329);
- 
-     function xe(ee) {
-       let {
-         store: Qe,
-         votes: je
-       } = ee;
-       const le = (0, Ge.e)(Qe, "lobby");
-       if ("lobby" !== le.wire[0]) return null;
-       const Me = le.wire;
-       return (0, ge.jsx)(ke.c, {
-         status: (0, ge.jsx)(Ee, {
-           wire: Me,
- ... (54 more removed lines; see GitHub link above)
+       dispose(tt) {
+         (0, kt.m)(this._material), super.dispose(tt)
+       }
+     }(0, Lt.f)(Tt.g, Ot), (0, Tt.j)({
+       disableUnusedSpecularTerm: Lt.c,
+       isLightingDisabled: tt => tt instanceof mt.StandardMaterial && tt.disableLighting
+     });
+     var rt = ht(42979);
+     class ft extends((0, Lt.d)(rt.f)) {}(0, Lt.f)(rt.f, ft);
+     var Kt = ht(43098),
+       it = ht(41332),
+       qt = ht(42326),
+       ot = ht(41465);
+     class It extends((0, Lt.d)(Kt.e)) {}(0, Lt.f)(Kt.e, It);
+     class Qt extends((0, Lt.d)(it.b)) {}(0, Lt.f)(it.b, Qt);
+     class Yt extends((0, Lt.d)(qt.k)) {}(0, Lt.f)(qt.k, Yt);
+ ... (12 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L563-L593` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L659-L660) · [Before (L563-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L563-L593)

```diff
-     function QQ(ee) {
-       let {
-         moments: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, pe.F)(), {
-         isTouchScreen: le
-       } = (0, Ae.n)(["isTouchScreen"]), {
-         bedLost: Me,
-         stamp: ae
-       } = Qe;
-       return (0, ge.jsxs)(ge.Fragment, {
-         children: [null !== Me && (0, ge.jsx)("div", {
-           className: "BedwarsBedLostEdge"
-         }, Me), null !== ae && (0, ge.jsx)(eQ.b, {
- ... (15 more removed lines; see GitHub link above)
+     function bt() {
+       return At
```

#### 33. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L597-L618` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L664) · [Before (L597-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L597-L618)

```diff
-       let {
-         myTeam: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, pe.F)();
-       return (0, ge.jsxs)("div", {
-         className: "BedwarsBedLostBanner",
-         children: [(0, ge.jsxs)("div", {
-           className: "BedwarsBedLostTitle FullyFancyText",
-           children: [(0, ge.jsx)("span", {
-             className: "BedwarsBedLostItem",
-             children: (0, ge.jsx)(Se.c, {
-               itemName: (0, Fe.i)(Qe),
-               amount: 0
-             })
- ... (6 more removed lines; see GitHub link above)
+       tt !== At && (At = tt, Lt.m.bm(Rt, tt))
```

#### 34. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L621-L664` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L667-L668) · [Before (L621-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L621-L664)

```diff
-     function lQ(ee) {
-       let {
-         hud: Qe,
-         wire: je,
-         moments: Me
-       } = ee;
-       const [ae, Re] = (0, le.useState)(null), [ne, Ye] = (0, le.useState)(null), {
-         top: re
-       } = (0, Ze.q)(ne, ae);
-       (0, De.e)(ne, re);
-       const [, , , oe, , Ke, ie, Ae] = je, we = "scheduled" === Ae[0] && (0 === ie.length || Qe.shrinkAt < Qe.scheduleAt[0]);
-       return (0, ge.jsxs)("div", {
-         ref: Re,
-         className: "BedwarsTopHud",
-         style: null === re ? void 0 : {
-           top: re
- ... (28 more removed lines; see GitHub link above)
+     function Gt(tt, pt) {
+       return null !== tt && null !== pt && tt > pt
```

#### 35. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L667-L710` → after: `L693-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L693-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L693-L697) · [Before (L667-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L667-L710)

```diff
-     function MQ(ee) {
-       let {
-         team: Qe,
-         mine: je,
-         flashing: le
-       } = ee;
-       const {
-         t: Me
-       } = (0, pe.F)(), {
-         isTouchScreen: ae
-       } = (0, Ae.n)(["isTouchScreen"]), [Re, ne, Ye, oe, Ke] = Qe, ie = "gone" !== ne;
-       return (0, ge.jsxs)("div", {
-         className: re()("BedwarsTeamChip", {
-           Mine: je,
-           Out: Ke,
-           NoBed: !ie && !Ke,
- ... (28 more removed lines; see GitHub link above)
+     function qt(tt, pt) {
+       return Object.assign((function(tt, ht, Lt, Rt) {
+         return pt(this.featureState, tt, ht, Lt, Rt)
+       }), {
+         fm: tt
```

#### 36. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L715-L731` → after: `L702-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L702-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L702-L724) · [Before (L715-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L715-L731)

```diff
-       let {
-         phase: Qe,
-         endsAt: je
-       } = ee;
-       const {
-         t: le
-       } = (0, pe.F)(), Me = (0, he.h)(je), ae = (0, Fe.C)(Qe);
-       return (0, ge.jsxs)("div", {
-         className: re()("BedwarsPhaseChip SmallTextBold", {
-           Red: "bedsGone" === Qe,
-           Pulse: Me <= 10
-         }),
-         children: [null !== ae && (0, ge.jsx)("span", {
-           className: "BedwarsPhaseItem",
-           children: (0, ge.jsx)(Se.c, {
-             itemName: ae,
- ... (1 more removed lines; see GitHub link above)
+       const pt = class extends rt.e {
+           constructor(pt, ht) {
+             const Lt = (0, Kt.$)(pt),
+               Rt = Lt && (0, Kt.r)(Lt, tt.name);
+             for (var At = arguments.length, bt = new Array(At > 2 ? At - 2 : 0), Ut = 2; Ut < At; Ut++) bt[Ut - 2] = arguments[Ut];
+             super(pt, tt.name, tt.priority, Rt ? Rt.defines : tt.defines(...bt), !1), this.featureState = void 0, this.featureState = ht, this._pluginManager._addPlugin(this), this._enable(!0), (0, Kt.v)(this._material, tt, this.featureState, this._pluginDefineNames)
+           }
+           getClassName() {
+             return tt.className
+           }
+           isCompatible(tt) {
+             return tt === it.c.GLSL || tt === it.c.WGSL
+           }
+         },
+         ht = (0, ft.f)(tt);
+       for (const [Lt, Rt] of Object.entries(ft.c)) {
+ ... (7 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L733-L741` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L726-L728) · [Before (L733-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L733-L741)

```diff
-         }), null === ae && (0, ge.jsx)(Ne.e, {
-           name: "shield-halved",
-           className: "BedwarsPhaseIcon"
-         }), (0, ge.jsx)("span", {
-           children: (0, Fe.l)(le, Qe)
-         }), (0, ge.jsx)("b", {
-           children: (0, he.d)(Me)
-         })]
-       })
+         }
+       }
+       return pt
```

#### 38. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L744-L849` → after: `L735-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L735-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L735-L736) · [Before (L744-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L744-L849)

```diff
-     function RQ(ee) {
-       let {
-         endsAt: Qe
-       } = ee;
-       const {
-         t: je
-       } = (0, pe.F)(), le = (0, he.h)(Qe);
-       return (0, ge.jsxs)("div", {
-         className: re()("BedwarsPhaseChip Red SmallTextBold", {
-           Pulse: 0 !== Qe && le <= 10
-         }),
-         children: [(0, ge.jsx)(Ne.e, {
-           name: "triangle-exclamation",
-           className: "BedwarsPhaseIcon"
-         }), (0, ge.jsx)("span", {
-           children: je(0 === Qe ? `${Fe.e}arenaCollapsing` : `${Fe.e}arenaCollapse`)
- ... (90 more removed lines; see GitHub link above)
+     function Dt(tt, pt, ht) {
+       return (0, Bt.f)(ht, pt.urls, (() => async function(tt, pt, ht) {
```

#### 39. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L851-L987` → after: `L738-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L738-L742) · [Before (L851-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L851-L987)

```diff
-           openEverythingMenuName: Me
-         } = (0, Ae.n)(["openEverythingMenuName"]), ae = Me === oe.r.SHOP, [Re, ne] = (0, le.useState)([]), Ye = (0, le.useRef)({}), re = (0, le.useRef)({}), Ke = (0, le.useRef)(0);
-         (0, le.useEffect)((() => {
-           let Qe = !1;
-           for (const le of Fe.c) {
-             const Me = ee[le],
-               Re = Ye.current[le];
-             var je;
-             if (Ye.current[le] = Me, void 0 !== Re && Me > Re && !ae) re.current[le] = (null !== (je = re.current[le]) && void 0 !== je ? je : 0) + Me - Re, Qe = !0
-           }
-           Qe && (window.clearTimeout(Ke.current), Ke.current = window.setTimeout((() => {
-             const ee = performance.now(),
-               Qe = Fe.c.flatMap((Qe => {
-                 var je;
-                 const le = null !== (je = re.current[Qe]) && void 0 !== je ? je : 0;
-                 return le > 0 ? [{
- ... (121 more removed lines; see GitHub link above)
+           width: Lt
+         } = tt[0].getSize(), Rt = tt.map(((tt, ht) => {
+           var Rt;
+           const At = Math.round(tt.getSize().height / Lt),
+             bt = null === pt || void 0 === pt ? void 0 : pt[ht];
```

#### 40. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L989-L1070` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L744-L745) · [Before (L989-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L989-L1070)

```diff
-             shown: {
-               toast: Qe,
-               until: Qe.at + 3e3
-             },
-             waiting: ee.waiting
-           }
-         }(ee, Ne)))
-       })), (0, Ve.e)(be("bedDestroyed"), (ee => {
-         if (!ee) return;
-         const [, Qe, je, , le, , Re] = ee.wire;
-         Re ? we({
-           until: performance.now() + 2500,
-           value: ee.seq
-         }) : (Se(Qe), "phase" !== je && ce({
-           accent: {
-             team: Qe
- ... (66 more removed lines; see GitHub link above)
+             pixels: bt && bt.byteLength === Lt * Lt * At * 4 ? bt : null !== (Rt = Mt.get(tt.getInternalTexture())) && void 0 !== Rt ? Rt : tt._readPixelsSync(),
+             layers: At
```

#### 41. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1072-L1099` → after: `L747-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L747-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L747-L751) · [Before (L1072-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1072-L1099)

```diff
-         me.current = je
-       }));
-       const Ge = performance.now(),
-         ge = re.current > Ge,
-         {
-           shown: Be
-         } = ne,
-         Le = null !== Be && Be.until > Ge;
-       (0, le.useEffect)((() => {
-         const ee = performance.now();
-         Ye((Qe => function(ee, Qe, je) {
-           const {
-             shown: le,
-             waiting: Me
-           } = ee, ae = null !== le && le.until > Qe;
-           if (je > Qe) return ae ? {
- ... (12 more removed lines; see GitHub link above)
+         })), At = Math.min(ht.Vr().getCaps().texture2DArrayMaxLayerCount, 256), Ut = (0, Bt.e)(Rt, Lt, At).map((tt => {
+           let {
+             pixels: pt,
+             layers: Rt
+           } = tt;
```

#### 42. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1101-L1105` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L753-L754) · [Before (L1101-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1101-L1105)

```diff
-             shown: {
-               toast: ne,
-               until: Qe + (Ye.length > 0 ? 2e3 : 3e3)
-             },
-             waiting: Ye
+             atlas: new Yt.e(pt, Lt, Lt, Rt, Qt.c.TEXTUREFORMAT_RGBA, ht, !0, !1, bt.b.NEAREST_NEAREST_MIPLINEAR),
+             layers: Rt
```

#### 43. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1107-L1118` → after: `L756-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L756-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L756-L788) · [Before (L1107-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1107-L1118)

```diff
-         }(Qe, ee, re.current)))
-       }), [ne, Le, ge]);
-       const Te = new Map([...Ke].filter((ee => {
-           let [, Qe] = ee;
-           return Qe > Ge
-         }))),
-         Ue = [Le ? Be.until : 0, ...Te.values(), null !== (Qe = null === Ae || void 0 === Ae ? void 0 : Ae.until) && void 0 !== Qe ? Qe : 0, null !== (je = null === Ne || void 0 === Ne ? void 0 : Ne.until) && void 0 !== je ? je : 0, ge && ne.waiting.length > 0 ? re.current : 0].f … [truncated]
-       return (0, oQ.d)(Ue.length > 0 ? Math.min(...Ue) : 0), {
-         toast: Le ? Be.toast : null,
-         flashes: Te,
-         bedLost: Ae && Ae.until > Ge ? Ae.value : null,
-         stamp: Ne && Ne.until > Ge ? Ne.value : null
+         }));
+         return tt.forEach(((tt, pt) => {
+           const Lt = tt.getInternalTexture();
+           Mt.has(Lt) || (! function(tt, pt) {
+             const ht = pt.createRawTexture(new Uint8Array(4), 1, 1, Qt.c.TEXTUREFORMAT_RGBA, !1, !1, bt.b.NEAREST_SAMPLINGMODE);
+             tt._hardwareTexture.release(), pt.unbindAllTextures(), ht._swapAndDie(tt, !1)
+           }(Lt, ht.Vr()), Mt.set(Lt, Rt[pt].pixels))
+         })), Ut
+       }(tt, pt.pixels, ht)))
+     }
+     const Mt = new WeakMap;
+     var Ct = ht(42038);
+     class jt extends(ot(Gt.e)) {
+       constructor(tt, pt) {
+         super(tt, pt), this.loaded = new Set, this.mirrors = void 0, this.mirrors = pt.textures.map((tt => tt.mirror)), pt.useWebGL2 && !pt.imagesPerAtlas.length && pt.textureAtlases.splice(0, pt.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((tt … [truncated]
+           tt.onLoadObservable.add((tt => {
+ ... (17 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1121-L1461` → after: `L791-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L791-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L791-L807) · [Before (L1121-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1121-L1461)

```diff
- 
-     function cQ(ee) {
-       var Qe, je;
-       return new Map((null !== (Qe = null === (je = ee.wire) || void 0 === je ? void 0 : je[6]) && void 0 !== Qe ? Qe : []).map(((Qe, je) => {
-         let [le] = Qe;
-         return [le, ee.scheduleAt[je]]
-       })))
-     }
- 
-     function vQ(ee) {
-       let {
-         store: Qe
-       } = ee;
-       const je = (0, Ge.e)(Qe, "hud"),
-         Me = (0, ve.o)(),
-         ae = pQ(Qe),
- ... (325 more removed lines; see GitHub link above)
+     var lt = ht(45968),
+       Xt = ht(45141),
+       st = ht(41223),
+       dt = ht(45972),
+       Wt = ht(45254),
+       ut = ht(45129),
+       Pt = ht(45901),
+       gt = ht(41665),
+       Ft = ht(45978);
+     class nt extends lt.c {
+       getData() {
+         return null
+       }
+       _rebuild() {}
+       restore() {
+         super._rebuild()
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1463-L1497` → after: `L809-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L809-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L809-L837) · [Before (L1463-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1463-L1497)

```diff
- 
-     function yQ(ee) {
-       let {
-         mvp: [Qe, je, le, , , Me, ae]
-       } = ee;
-       const {
-         t: Re
-       } = (0, pe.F)(), ne = (0, ve.q)();
-       return (0, ge.jsxs)("div", {
-         className: "BedwarsResultsMvp",
-         style: (0, Fe.r)(le),
-         children: [(0, ge.jsx)("span", {
-           className: "BedwarsResultsCrown",
-           children: (0, ge.jsx)(Ne.e, {
-             name: "crown"
-           })
- ... (19 more removed lines; see GitHub link above)
+     const vt = {
+       Mesh: dt.d,
+       TransformNode: Pt.e,
+       Um: lt.c,
+       VertexBuffer: lt.g,
+       BoundingInfo: Xt.b,
+       ar: st.ar,
+       ArenaBuffer: nt,
+       SubMesh: ut.d,
+       VertexData: Wt.b,
+       MirroredGeometry: Ft.b,
+       meshFromArrays: Ft.c,
+       plainMeshFromArrays: Ft.e
+     };
+     (0, gt.f)(vt);
+     var Zt = ht(41478);
+ ... (13 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1500-L1504` → after: `L840-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L840-L841) · [Before (L1500-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1500-L1504)

```diff
-     function IQ(ee) {
-       let {
-         entry: [Qe, je],
-         mine: le
-       } = ee;
+     function Nt(tt, pt) {
+       if (!(pt instanceof Lt.StandardMaterial) || pt.specularTexture) return;
```

#### 47. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1506-L1544` → after: `L843-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L843-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L843-L880) · [Before (L1506-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1506-L1544)

```diff
-         t: Me
-       } = (0, pe.F)();
-       return (0, ge.jsxs)("li", {
-         className: re()("BedwarsResultsPlace SmallTextBold", {
-           Mine: le
-         }),
-         style: (0, Fe.r)(Qe),
-         children: [(0, ge.jsxs)("span", {
-           className: "BedwarsResultsPlaceNumber",
-           children: ["#", je]
-         }), (0, ge.jsx)(qe, {
-           team: Qe
-         }), (0, ge.jsx)("span", {
-           className: "BedwarsResultsPlaceTeam",
-           children: (0, Fe.o)(Me, Qe)
-         })]
- ... (23 more removed lines; see GitHub link above)
+         r: ht,
+         g: Rt,
+         b: At
+       } = pt.specularColor;
+       0 === ht && 0 === Rt && 0 === At && (tt.SPECULARTERM = !1)
+     }(0, kt.f)({
+       disableUnusedSpecularTerm: Nt
+     });
+     var wt = ht(41398),
+       xt = ht(41680);
+     const Ht = new RegExp(`^#define ${et.b}\\s*$`, "m");
+     class Vt extends(ot(et.d)) {
+       constructor(tt, pt) {
+         super(tt, pt), this.Wr = !1, pt.ditherOnlyWhileFading && (xt.e.add(tt), this.prewarmDitherTwins(tt))
+       }
+       prewarmDitherTwins(tt) {
+ ... (22 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1546-L1548` → after: `L882-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L882-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L882-L886) · [Before (L1546-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1546-L1548)

```diff
-       }), [Me]), (0, ge.jsx)(WQ, {
-         store: Me
-       })
+         return null !== pt.effect
+       }
+       dispose(tt) {
+         this.Wr = !0, super.dispose(tt)
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1551-L1591` → after: `L891-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L891-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L891-L925) · [Before (L1551-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1551-L1591)

```diff
-     function sQ(ee) {
-       return (0, ge.jsxs)(ge.Fragment, {
-         children: [(0, ge.jsx)(vQ, {
-           ...ee
-         }), (0, ge.jsx)(HQ, {
-           ...ee
-         }), (0, ge.jsx)(xe, {
-           ...ee
-         })]
-       })
-     }
-     const bQ = "BedwarsUi",
-       dQ = function(ee, Qe, je) {
-         let Ye;
-         const re = new de;
-         let oe = null,
- ... (25 more removed lines; see GitHub link above)
+     function Et(tt, pt) {
+       zt.set(tt, pt)
+     }
+     Et(Ut.b, It), Et(Gt.e, jt), Et(et.d, Vt), Et(kt.i, yt), Et(mt.c, ct), (0, Tt.b)({
+       create: (tt, pt) => {
+         const ht = new Lt.StandardMaterial(tt.name, pt);
+         return (0, wt.m)(tt, ht), ht.detailMap._pluginDefineNames
+       },
+       write: (tt, pt, ht) => {
+         (0, wt.V)(tt.mirror, pt, ht)
+       },
+       addFeature: (tt, pt, ht) => {
+         const Lt = zt.get(pt.feature);
+         if (!Lt) throw new Error(`${pt.feature.name} has no plugin class (registerPluginClass)`);
+         new Lt(tt.mirror, pt.state, ...ht)
+       },
+ ... (19 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1594-L1601` → after: `L942-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L942-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L942-L976) · [Before (L1594-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1594-L1601)

```diff
-           onPlayerAltAction: (ee, Qe, je, le, Me, ae) => {
-             ((ee, Qe) => {
-               if (!Qe || "Mesh" !== Ye.getEntityType(Qe)) return;
-               const je = Ye.getEntityName(Qe);
-               "Upgrades" === je ? Ye.openShop(ee, !1, "Upgrades") : "Items" === je && Ye.openShop(ee, !1, "Recommended")
-             })(ee, ae)
-           }
-         }
+           it = new bt.b(null, pt, Kt);
+         wt.q.set(it, mt), Object.assign(it, et), it.updateURL(Lt, rt);
+         const qt = it.getInternalTexture();
+         qt && (qt.label = ft), tt.uvSet = it.coordinatesIndex, tt.matrix.set((0, wt.M)(it)), (0, Ot.F)(tt, it)
+       },
+       cube: (tt, pt, ht) => {
+         let {
+           rootUrl: Lt,
+           files: At,
+           noMipmap: Ut,
+           luminance: Gt
+         } = ht;
+         const {
+           samplingMode: et
+         } = tt.sampler, kt = et === (0, Ot.x)(Ut) ? null : () => {
+           (0, wt.L)(mt, et)
+ ... (19 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1604` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L980) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1604)

```diff
-   37161: (ee, Qe, je) => {
+   45978: (tt, pt, ht) => {
```

#### 52. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1606-L1610` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L982) · [Before (L1606-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1606-L1610)

```diff
-       A: () => me,
-       C: () => ie,
-       F: () => Ye,
-       I: () => oe,
-       L: () => Pe,
+       b: () => kt,
```

#### 53. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1612-L1618` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L984) · [Before (L1612-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1612-L1618)

```diff
-       e: () => Me,
-       i: () => ne,
-       l: () => Ke,
-       o: () => re,
-       r: () => Re,
-       v: () => we,
-       z: () => fe
+       e: () => Tt
```

#### 54. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1620-L1627` → after: `L986-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L986-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L986-L997) · [Before (L1620-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1620-L1627)

```diff
-     var le = je(450);
-     const Me = "bedwarsHud:",
-       ae = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function Re(ee) {
-       if ("" !== ee) return {
-         "--team": (0, le.bb)(ee),
-         "--teamText": (0, le.cb)(ee)
+     var Lt = ht(45968),
+       Rt = ht(44897),
+       At = ht(45141),
+       bt = ht(45261),
+       Ut = ht(45972),
+       Gt = ht(45254),
+       et = ht(41533);
+     class kt extends bt.c {
+       constructor() {
+         super(...arguments), this.model = null, this.onGeometryUpdated = (tt, pt) => {
+           this.releaseUnlessInstanced(pt)
+         }, this.onLinked = null
```

#### 55. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1629-L1669` → after: `L999-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L999-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L999-L1084) · [Before (L1629-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1629-L1669)

```diff
-     }
- 
-     function ne(ee) {
-       return `${(0,le.Z)(ee)} Bed`
-     }
- 
-     function Ye(ee) {
-       const Qe = /^_?(\w+) Bed$/.exec(ee);
-       return Qe ? (0, le.S)(Qe[1]) : null
-     }
- 
-     function re(ee, Qe) {
-       return ee(`${Me}team_${Qe}`)
-     }
- 
-     function oe(ee, Qe) {
- ... (25 more removed lines; see GitHub link above)
+       link(tt) {
+         var pt;
+         (0, et.m)(tt), this.model = tt, null === (pt = this.onLinked) || void 0 === pt || pt.call(this, tt)
+       }
+       relink() {
+         this.release();
+         const tt = [];
+         for (const Rt of Object.values(this._vertexBuffers))
+           if (!Rt.getIsInstanced()) {
+             const {
+               byteOffset: pt,
+               byteStride: ht,
+               type: Lt,
+               normalized: At
+             } = Rt;
+             tt.push({
+ ... (70 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1675-L1685` → after: `L1089-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1089-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L1089-L1103) · [Before (L1675-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1675-L1685)

```diff
-       return Ae.has(Qe) ? ee(`${Me}upgrade_${Qe}`, {
-         level: (0, le.T)(je)
-       }) : ee("alarm" === Qe && je >= 2 ? `${Me}upgrade_recallAlarm` : `${Me}upgrade_${Qe}`)
-     }
- 
-     function fe(ee) {
-       return ee.chest ? null : ae.map((Qe => {
-         let je = 0;
-         for (const Me of ee.player) {
-           var le;
-           if ((null === Me || void 0 === Me ? void 0 : Me.name) === Qe) je += null !== (le = Me.amount) && void 0 !== le ? le : 1
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ut.d(tt, ht);
+       const Rt = (0, et.k)(pt),
+         {
+           positions: At,
+           normals: mt,
+           uvs: Tt,
+           indices: Ot,
+           named: rt = {}
+         } = pt,
+         ft = new Gt.b;
+       ft.positions = At, ft.normals = null !== mt && void 0 !== mt ? mt : null, ft.uvs = null !== Tt && void 0 !== Tt ? Tt : null, ft.indices = Ot;
+       const Kt = new kt(bt.c.RandomId(), ht, ft, !1, Lt);
+       for (const {
+           kind: bt,
+           components: Ut
```

#### 57. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1687-L1703` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L1105-L1106) · [Before (L1687-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1687-L1703)

```diff
-         return je
-       })).join(",")
-     }
- 
-     function Ne(ee) {
-       return ee.split(",").map(Number)
-     }
- 
-     function Pe(ee, Qe) {
-       const je = null === Qe ? void 0 : Ne(Qe);
-       return Object.fromEntries(ae.map(((Qe, le) => {
-         var Me;
-         const ae = ee[Qe],
-           Re = null !== (Me = null === ae || void 0 === ae ? void 0 : ae.amount) && void 0 !== Me ? Me : 0,
-           ne = null === ae || void 0 === ae ? void 0 : ae.inventoryAmount;
-         return [Qe, je && void 0 !== ne ? Math.max(0, Re + je[le] - ne) : Re]
- ... (1 more removed lines; see GitHub link above)
+         of Rt.vertexAttributes) bt in rt && Lt.setVerticesData(bt, rt[bt], !1, Ut);
+       return Kt.link(Rt), Lt
```

#### 58. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1706-L1711` → after: `L1109-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1109-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L1109-L1123) · [Before (L1706-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1706-L1711)

```diff
-     function me(ee, Qe) {
-       const je = Ne(Qe);
-       return ae.every(((Qe, le) => {
-         var Me;
-         return (null === (Me = ee[Qe]) || void 0 === Me ? void 0 : Me.inventoryAmount) === je[le]
-       }))
+     function Tt(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const Rt = new Ut.d(tt, ht),
+         {
+           positions: At,
+           normals: bt,
+           uvs: et,
+           indices: kt
+         } = pt;
+       return Object.assign(new Gt.b, {
+         positions: At,
+         normals: bt,
+         uvs: et,
+         indices: kt
+       }).applyToMesh(Rt, Lt), Rt
```

#### 59. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1714-L1733` → after: `L1126-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1126-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L1126-L1147) · [Before (L1714-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1714-L1733)

```diff
-   41897: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => ne
-     });
-     var le = je(450),
-       Me = je(40737),
-       ae = je(6094);
-     const Re = ["Leaf Bed", "_Leaf Bed Head", ...le.Pc.flatMap((ee => [`${ee} Bed`, `_${ee} Bed Head`, `${ee} Strongbed`, `_${ee} Strongbed Head`]))];
- 
-     function ne() {
-       let ee;
-       return {
-         onCreate(Qe) {
-           ee = Qe
-         },
-         altVetoBlocks: Re,
- ... (4 more removed lines; see GitHub link above)
+   45962: (tt, pt, ht) => {
+     function Lt(tt, pt, ht) {
+       const Lt = pt * pt * 4,
+         Rt = tt[0].layers,
+         At = Rt * (tt.length - 1) + tt[tt.length - 1].layers,
+         bt = new Uint8Array(At * Lt);
+       tt.forEach(((pt, ht) => {
+         const At = ht + 1 < tt.length ? Math.min(pt.layers, Rt) : pt.layers;
+         bt.set(new Uint8Array(pt.pixels.buffer, pt.pixels.byteOffset, At * Lt), ht * Rt * Lt)
+       }));
+       const Ut = Math.max(1, Math.min(At, ht || At));
+       if (Ut === At) return [{
+         pixels: bt,
+         layers: At
+       }];
+       const Gt = [];
+ ... (6 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1739` → after: `L1152-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L1152-L1153) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1739)

```diff
-       b: () => ne
+       e: () => Lt,
+       f: () => At
```

#### 61. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1741-L1744` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L1155) · [Before (L1741-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1741-L1744)

```diff
-     var le = je(1315),
-       Me = je.n(le),
-       ae = je(40440),
-       Re = je(1515);
+     const Rt = new WeakMap;
```

#### 62. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1746-L2062` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L1157) · [Before (L1746-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L1746-L2062)

```diff
-     function ne(ee) {
-       let {
-         place: Qe,
-         hidden: je = !1,
-         children: le
-       } = ee;
-       return "OverHotbar" !== Qe ? (0, Re.jsx)("div", {
-         className: Me()("ClientGameCentreSlot", Qe, {
-           Hidden: je
-         }),
-         children: le
-       }) : (0, Re.jsx)(ae.e, {
-         children: (0, Re.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, Re.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
- ... (301 more removed lines; see GitHub link above)
+     function At(tt, pt, ht) {
```

#### 63. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2064-L3002` → after: `L1159-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L1159-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/191.js#L1159-L1171) · [Before (L2064-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/191.js#L2064-L3002)

```diff
-       return null !== (ee = null === (Qe = Be(Re.c)) || void 0 === Qe ? void 0 : Qe.price) && void 0 !== ee ? ee : null
-     }
- 
-     function de(ee, Qe, je, Me) {
-       const {
-         t: ae
-       } = (0, Se.F)(), [ne, Ye] = (0, le.useState)(!1), [re, oe] = (0, le.useState)(!1), Ke = Me && "open" === (null === ee || void 0 === ee ? void 0 : ee[0]) ? ee[1] : null, ie = Me && "pending" === (null === ee || void 0 === ee ? void 0 : ee[0]);
-       (0, le.useEffect)((() => {
-         if (!Me) return;
-         Qe.showAddMap(!0);
-         const ee = setInterval((() => {
-           Qe.showAddMap(!0)
-         }), Ie);
-         return () => {
-           clearInterval(ee), Qe.showAddMap(!1)
-         }
- ... (923 more removed lines; see GitHub link above)
+       const bt = null !== (Lt = Rt.get(tt)) && void 0 !== Lt ? Lt : new Map;
+       Rt.set(tt, bt);
+       const Ut = null !== (At = bt.get(pt[0])) && void 0 !== At ? At : [];
+       bt.set(pt[0], Ut);
+       const Gt = Ut.find((tt => tt.urls.length === pt.length && tt.urls.every(((tt, ht) => tt === pt[ht]))));
+       if (Gt) return Gt.built;
+       const et = {
+         urls: [...pt],
+         built: ht()
+       };
+       return Ut.push(et), et.built.catch((() => {
+         Ut.splice(Ut.indexOf(et), 1)
+       })), et.built
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L4)

```diff
-   45527: (ee, Qe, je) => {
+   37449: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L6-L10)

```diff
-       c: () => Ne,
-       e: () => ie,
-       g: () => we,
-       h: () => Ae,
-       j: () => fe
+       b: () => mt
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L12-L30` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L8-L14) · [Before (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L12-L30)

```diff
-     var le = je(430),
-       Me = je(2913),
-       ae = je(151),
-       Re = je(40907),
-       ne = je(41162),
-       Ye = je(40997),
-       re = je(41378);
-     class oe {
-       constructor(ee, Qe) {
-         this.pose = ee, this.nodes = void 0, this.nodes = ee.boneNames.map((ee => Qe.get(ee)))
-       }
-       get lengthSeconds() {
-         return this.pose.clip.lengthSeconds
-       }
-       write(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
- ... (3 more removed lines; see GitHub link above)
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(1797),
+       bt = ht(1790),
+       Ut = ht(2521),
+       Gt = ht(2353),
+       et = ht(1504);
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L33-L47` → after: `L17-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L17-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L17-L22) · [Before (L33-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L33-L47)

```diff
-       ee.unfreezeWorldMatrix();
-       for (const Qe of ee.getChildren()) Ke(Qe)
-     }
-     async function ie(ee, Qe, je, le) {
-       let {
-         keepTransforms: Me,
-         backFaceCulling: ae
-       } = le;
-       const Re = await (0, Ye.k)(Qe, ee),
-         ne = (0, Ye.f)(null !== je && void 0 !== je ? je : Qe, ee, void 0, ae);
-       (0, Ye.l)(Re, ne, {
-         keepTransforms: Me,
-         backFaceCulling: ae,
-         onProcessedMesh: Qe => {
-           ee.dRe(Qe, !1), Qe.isVisible = !1
+       return Array.isArray(tt) ? tt.map((tt => "object" === typeof tt && "style" in tt && tt.style ? {
+         ...tt,
+         style: {
+           ...tt.style,
+           colour: void 0,
+           color: void 0
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L49-L55` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L24) · [Before (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L49-L55)

```diff
-       });
-       for (const Ye of Re.rootNodes) Ke(Ye);
-       return Re
-     }
- 
-     function Ae(ee, Qe) {
-       for (const je of [ee, ...ee.getChildMeshes()]) "isVisible" in je && (je.isVisible = Qe)
+       } : tt)) : tt
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L59-L61` → after: `L28-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L28-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L28-L81) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L59-L61)

```diff
-       const Qe = new Map;
-       for (const je of ee.getNodes()) Qe.set(je.name, je);
-       return Qe
+       var pt, ht;
+       let {
+         title: Lt,
+         buttonText: mt,
+         onClick: Tt,
+         analyticsClick: Ot,
+         touchPressOn: rt,
+         compact: ft = !1
+       } = tt;
+       return (0, et.jsxs)("div", {
+         className: Rt()("ShopHyperOffer", {
+           Compact: ft
+         }),
+         "data-pad-focusable": !0,
+         ...(0, At.getAnalyticsClickAttributes)(Ot),
+         ...rt ? (0, bt.g)(Tt, rt) : {
+ ... (38 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L64-L65` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L90-L92) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L64-L65)

```diff
-     function fe(ee, Qe, je, le) {
-       Ae(ee, !0), (0, Ye.s)(ee, Qe.overlayColour), je.attachTransformNode(ee, le, je.getNamedNode(le, Qe.destNode))
+     function Rt(tt, pt) {
+       const ht = performance.now() + tt;
+       return 0 !== pt && Math.abs(ht - pt) < Lt ? pt : ht
```

#### 8. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L68-L91` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L103-L104) · [Before (L68-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L68-L91)

```diff
-       constructor(ee, Qe, je) {
-         this.KN = ee, this.thinInstMgr = Qe, this.uE = je, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
-       }
-       loadModel(ee) {
-         const {
-           modelGlb: Qe,
-           texture: je,
-           animation: le
-         } = ee, Me = (0, Ye.j)(Qe, je);
-         return Me in this.modelCache || (this.modelCache[Me] = (async () => {
-           try {
-             const Me = we(await ie(this.KN, Qe, je, (0, ne.i)(ee))),
-               ae = void 0 === le ? null : (0, re.h)(le, (ee => {
-                 const Qe = Me.get(ee);
-                 return Qe ? (0, re.g)(Qe) : null
-               }));
- ... (8 more removed lines; see GitHub link above)
+       constructor(tt, pt) {
+         this.sliceEvent = tt, this.slices = pt, this.seq = 0
```

#### 9. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L93-L134` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L106-L107) · [Before (L93-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L93-L134)

```diff
-       async update(ee, Qe) {
-         var je;
-         const {
-           thinInstMgr: ae,
-           uE: Re
-         } = this;
-         this.cosmeticNames[ee] = Qe;
-         const ne = this.attachmentsByType[ee];
-         if (ne)
-           for (const {
-               mesh: Me,
-               destNode: re,
-               bones: oe,
-               walkPosed: Ke
-             }
-             of ne) {
- ... (26 more removed lines; see GitHub link above)
+       get(tt) {
+         return this.slices[tt]
```

#### 10. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L136-L142` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L109-L110) · [Before (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L136-L142)

```diff
-       writeWalk(ee, Qe, je) {
-         for (const le in this.attachmentsByType)
-           for (const Me of this.attachmentsByType[le]) {
-             const le = null === Me.bones ? (0, ae.c)(ee.attachmentClips, Me.modelGlb) : void 0,
-               Re = void 0 === le ? null : Pe(Me, le);
-             null !== Re && (Re.write(Qe * Re.lengthSeconds, je), Me.walkPosed = 0 === je ? null : Re)
-           }
+       set(tt, pt) {
+         this.slices[tt] = pt, Lt.m.bm(this.sliceEvent(tt), pt, !0)
```

#### 11. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L144-L145` → after: `L112-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L112-L117) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L144-L145)

```diff
-       writePoses(ee) {
-         for (const Qe of this.shownBones) Qe.write(ee)
+       entry(tt) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: tt
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L150-L160` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L122) · [Before (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L150-L160)

```diff
-       let je = ee.walkBones.get(Qe);
-       if (void 0 === je) {
-         const {
-           nodesByName: le
-         } = ee, Me = (0, re.h)(Qe, (ee => {
-           const Qe = le.get(ee);
-           return Qe ? (Qe.rotationQuaternion ??= Re.Quaternion.FromEulerVector(Qe.rotation), (0, re.g)(Qe)) : null
-         }));
-         je = null === Me ? null : new oe(Me, le), ee.walkBones.set(Qe, je)
-       }
-       return je
+       return (0, Rt.c)(tt.sliceEvent(pt), (() => tt.get(pt)))
```

#### 13. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L163` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L125) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L163)

```diff
-   45497: (ee, Qe, je) => {
+   43632: (tt, pt, ht) => {
```

#### 14. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L165-L167` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L127) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L165-L167)

```diff
-       openMobLineupPreview: () => xe,
-       openMobPreview: () => Xe,
-       openPetPreview: () => Ee
+       default: () => Hp
```

#### 15. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L169-L188` → after: `L129-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L129-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L129-L159) · [Before (L169-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L169-L188)

```diff
-     var le = je(44253),
-       Me = je(44504),
-       ae = je(45500),
-       Re = je(41040),
-       ne = je(40907),
-       Ye = je(44667),
-       re = je(45523),
-       oe = je(42347),
-       Ke = je(40992),
-       ie = je(40971),
-       Ae = je(40899),
-       we = je(42247),
-       fe = je(42243),
-       Ne = je(41962),
-       Pe = je(41162),
-       me = je(40997),
- ... (4 more removed lines; see GitHub link above)
+     var Lt = ht(64);
+     const Rt = "bedwarsLobby";
+     var At = ht(3981),
+       bt = ht(42245),
+       Ut = ht(43637),
+       Gt = ht(1330),
+       et = ht.n(Gt),
+       kt = ht(424),
+       mt = ht(417),
+       Tt = ht(702),
+       Ot = ht(22),
+       rt = ht(11473),
+       ft = ht(2444),
+       Kt = ht(1679),
+       it = ht(2353),
+       qt = ht(1762),
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L191-L225` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L162-L163) · [Before (L191-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L191-L225)

```diff
-       const je = function(ee) {
-         return ee.flatMap((ee => {
-           var Qe;
-           let [je, le] = ee;
-           const Me = void 0 === le || null === (Qe = (0, ve.m)(je, le)) || void 0 === Qe ? void 0 : Qe.attachments;
-           return null !== Me && void 0 !== Me ? Me : []
-         }))
-       }(Qe).map((Qe => function(ee, Qe) {
-         const {
-           modelGlb: je,
-           texture: le
-         } = Qe, Me = (0, Pe.i)(Qe), ae = `${(0,me.j)(je,le)}|${Me.keepTransforms}`;
-         let Re = Se.get(ae);
-         return Re || (Re = (0, ce.e)(ee, je, le, Me).then(ce.g, (ee => {
-           throw Se.delete(ae), ee
-         })), Se.set(ae, Re)), Re
- ... (19 more removed lines; see GitHub link above)
+       return tt(lt["player" === pt ? "other" : pt])
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L227-L244` → after: `L165-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L165-L171) · [Before (L227-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L227-L244)

```diff
-     function Ce() {
-       if (null !== qe) return qe;
-       const ee = document.createElement("canvas");
-       ee.classList.add("MobPreviewCanvas");
-       const Qe = new le.b(ee, !0, {
-         preserveDrawingBuffer: !0
-       });
-       Qe.kRe = (0, pe.i)().CK.engine.kRe;
-       const je = new Me.e(Qe);
-       je.clearColor = new Re.e(0, 0, 0, 0), je.ambientColor = new Re.Color3(1, 1, 1);
-       const re = new ae.d("PP", Math.PI / 2, Math.PI / 2, Be, ne.Qf.Zero(), je),
-         oe = new Ye.d("light", new ne.Qf(-.1, 1, -.3), je);
-       return oe.diffuse = new Re.Color3(1, 1, 1), oe.specular = new Re.Color3(1, 1, 1), oe.groundColor = new Re.Color3(.5, .5, .5), qe = {
-         engine: Qe,
-         KN: je,
-         canvas: ee,
- ... (2 more removed lines; see GitHub link above)
+     function st(tt, pt) {
+       const [, ht, Lt, Rt, At] = pt;
+       return "spectated" === ht ? "" === Rt ? tt(`${jt}matchOver`) : tt(`${jt}teamWins`, {
+         team: (0, Mt.j)(tt, Rt)
+       }) : "win" === ht ? tt(`${jt}victory`) : 0 === Lt || At.length <= 2 ? tt(`${jt}defeat`) : tt(`${jt}placeTitle`, {
+         place: String(Lt)
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L248-L250` → after: `L175-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L175-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L175-L182) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L248-L250)

```diff
-       return Je[ee] ??= (0, Ne.s)(ee, Ce().KN, !0).catch((Qe => {
-         throw delete Je[ee], Qe
-       })), Je[ee]
+       var pt;
+       const ht = null === (pt = (0, Dt.g)(tt, "hud").wire) || void 0 === pt ? void 0 : pt[0],
+         {
+           wire: Lt,
+           lobbyAt: Rt
+         } = (0, Dt.g)(tt, "roundEnd"),
+         At = (0, Bt.l)(Rt) > 0;
+       return "ended" === ht && "roundEnd" === Lt[0] && "spectated" !== Lt[1] && At ? Lt : null
```

#### 19. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L254-L257` → after: `L186-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L186-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L186-L206) · [Before (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L254-L257)

```diff
-       let Qe = We.get(ee);
-       return Qe || (Qe = ge.y[ee].loadModel(Ce().KN, !1).then((ee => (ee.sG(!1), ee)), (Qe => {
-         throw We.delete(ee), Qe
-       })), We.set(ee, Qe)), Qe
+       let {
+         result: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ot.A)(), Lt = pt[3];
+       return (0, Ct.jsxs)("div", {
+         className: et()("BedwarsResultHeading", {
+           Won: "win" === pt[1]
+         }),
+         children: [(0, Ct.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: st(ht, pt)
+         }), "" !== Lt && (0, Ct.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, Mt.k)(Lt),
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L260-L261` → after: `L209-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L209-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L209-L222) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L260-L261)

```diff
-     function He() {
-       return 2 * Be * Math.tan(Ce().camera.fov / 2)
+     function ut(tt) {
+       let {
+         team: pt,
+         gone: ht = !1
+       } = tt;
+       return (0, Ct.jsx)("span", {
+         className: et()("BedwarsBedIcon", {
+           Gone: ht
+         }),
+         children: (0, Ct.jsx)(Yt.e, {
+           itemName: (0, Mt.h)(pt),
+           amount: 0
+         })
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L265` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L226) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L265)

```diff
-       var Qe, je, le;
+       var pt;
```

#### 22. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L267-L276` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L228-L230) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L267-L276)

```diff
-         mobType: Me,
-         variation: ae,
-         animation: Re
-       } = ee, Ye = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const ve = null !== (Qe = null === Ye || void 0 === Ye ? void 0 : Ye.size) && void 0 !== Qe ? Qe : 1,
-         Se = null !== (je = null === Ye || void 0 === Ye ? void 0 : Ye.cosmetics) && void 0 !== je ? je : [],
-         Be = null !== (le = null === Ye || void 0 === Ye ? void 0 : Ye.YL) && void 0 !== le ? le : null;
-       let Te = !1,
-         Ue = null,
-         qe = null;
+         store: ht,
+         variation: Lt
+       } = tt;
```

#### 23. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L278-L335` → after: `L232-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L232-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L232-L361) · [Before (L278-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L278-L335)

```diff
-         engine: Je,
-         KN: We
-       } = Ce(), se = We.onBeforeRenderObservable.add((() => {
-         var ee;
-         null === (ee = qe) || void 0 === ee || ee.render(Je.getDeltaTime())
-       })), be = null === Be ? null : Ie(Be).catch((ee => (console.error(`Mob preview: could not load ${Be}`, ee), null)));
-       return Promise.all([ye(Me), be, he(Ce().KN, Se)]).then((ee => {
-         var Qe, je, le, he;
-         let [Je, We, ye] = ee;
-         if (Te) return;
-         const Ie = (0, pe.i)().CK.XE,
-           {
-             hitBoxDimensions: se
-           } = (0, oe.h)(Me),
-           be = ze / Math.max(se.height, se.width);
-         if (Ue = (0, Ne.i)(Me, be * ve, !0, !0), Ie.setPosition(Ue, Pe, -se.height * be / 2 + (null !== (Qe = null === Ye || void 0 === Ye ? void 0 : Ye.lift) && void 0 !== Qe ? Qe : 0) * He(), 0), Ie.setRotationEulerY(Ue, Le), Je.meshApi instanceof Fe.c && Se.length > 0) {
- ... (42 more removed lines; see GitHub link above)
+         t: Rt
+       } = (0, ot.A)(), bt = (0, Dt.g)(ht, "leaderboard"), Ut = (0, Dt.g)(ht, "spectators"), Gt = (0, Qt.k)(), [, mt = "", Tt = "", ft = "", , it = []] = null !== (pt = (0, Dt.g)(ht, "hud").wire) && void 0 !== pt ? pt : [], Yt = it.filter((tt => tt[3] > 0)), Bt = (0, Mt.y)(Yt, ft) … [truncated]
+       return (0, Ct.jsx)(It.k, {
+         titleId: "bedwarsBoardTitle",
+         title: Rt(`${jt}mode_${null!==Lt&&void 0!==Lt?Lt:"4v4v4v4"}`),
+         className: et()("BedwarsBoard", {
+           BedwarsBoardCols3: Ft(it.length)
+         }),
+         leading: (0, Ct.jsxs)(qt.J, {
+           className: "BedwarsBoardLeave",
+           onClick: () => {
+             (0, rt.d)()
+           },
+           children: [(0, Ct.jsx)(Kt.e, {
+             name: "arrow-left"
+           }), " ", Rt(`${jt}leave`)]
+ ... (114 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L339-L343` → after: `L365-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L365-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L365-L370) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L339-L343)

```diff
-       return se({
-         mobType: "NPC",
-         variation: null,
-         animation: ee.animation
-       }, ee, Qe)
+       var ht;
+       if ((null === tt || void 0 === tt ? void 0 : tt.name) !== pt) return pt;
+       const Lt = null === (ht = tt.cosmetics) || void 0 === ht ? void 0 : ht.nameColour;
+       return (0, Ct.jsx)(it.c, {
+         text: (0, mt.x)(tt.ranks, pt, Lt === Tt.e ? void 0 : Lt)
+       })
```

#### 25. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L347-L373` → after: `L374-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L374-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L374-L383) · [Before (L347-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L347-L373)

```diff
-       let {
-         mobType: Qe,
-         variation: je,
-         metaInfo: le,
-         tamed: Me
-       } = ee, ae = !1, Re = null, ne = 0;
-       const Ye = (0, pe.i)(),
-         re = Ye.CK.XE,
-         oe = ee => {
-           ne += Ue * (ee / 1e3) % (2 * Math.PI), re.setRotationEulerY(Re, ne)
-         };
-       return ye(Qe).then((ee => {
-         if (ae) return;
-         Re = (0, Ne.i)(Qe, Te, !0, !0), re.setPosition(Re, 0, -Te, 0), ee.meshApi.updateVariation(Re, Qe, je);
-         const ne = {
-           wool: "Sheared" !== le,
- ... (11 more removed lines; see GitHub link above)
+       var pt, ht;
+       const Lt = null === tt || void 0 === tt || null === (pt = tt.values) || void 0 === pt ? void 0 : pt.rank,
+         Rt = null === tt || void 0 === tt || null === (ht = tt.values) || void 0 === ht ? void 0 : ht.mmrDisplay;
+       return void 0 === Lt || void 0 === Rt ? null : (0, Ct.jsxs)(Ct.Fragment, {
+         children: [(0, Ct.jsx)(it.c, {
+           text: Lt
+         }), " \xb7 ", (0, Ct.jsx)(it.c, {
+           text: Rt
+         })]
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L375-L401` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L385-L389) · [Before (L375-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L375-L401)

```diff
-     class ke {
-       constructor(ee, Qe) {
-         this.place = Qe, this.remove = null;
-         const {
-           engine: je,
-           KN: le,
-           canvas: Me
-         } = Ce();
-         ee.appendChild(Me), je.resize(), je.runRenderLoop((() => {
-           le.render()
-         }))
-       }
-       show(ee) {
-         var Qe;
-         null === (Qe = this.remove) || void 0 === Qe || Qe.call(this), this.remove = this.place(ee)
-       }
- ... (11 more removed lines; see GitHub link above)
+     var Zt = ht(43669);
+     const yt = ["bedDestroyed", "teamEliminated", "upgrade", "alarm", "death"];
+ 
+     function Nt(tt) {
+       return `bedwars:${tt}`
```

#### 27. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L403-L411` → after: `L391-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L391-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L391-L416) · [Before (L403-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L403-L411)

```diff
-     class Oe {
-       constructor(ee) {
-         this.preview = void 0, this.view = {
-           figures: [],
-           shown: []
-         }, this.aspect = 1, this.placed = [], this.preview = new ke(ee, (() => () => {}))
-       }
-       show(ee) {
-         ee.figures !== this.view.figures && this.preload(ee.figures), this.view = ee, this.place()
+     class wt extends Dt.c {
+       constructor() {
+         super(Nt, {
+           hud: {
+             wire: null,
+             scheduleAt: [],
+             shrinkAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+           },
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L413-L414` → after: `L418-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L418-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L418-L444) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L413-L414)

```diff
-       resize(ee, Qe) {
-         this.preview.resize(ee, Qe), this.aspect = ee / Qe, this.place()
+       dm(tt, pt) {
+         switch (tt) {
+           case "bedwarsHud":
+             return this.receiveHud(pt), !0;
+           case Rt: {
+             const tt = pt;
+             return this.set("lobby", {
+               wire: tt,
+               startsAt: "lobby" === tt[0] ? (0, Zt.e)(tt[2], this.get("lobby").startsAt) : 0
+             }), !0
+           }
+           case "bedwarsRoundEnd": {
+             const tt = pt;
+             return this.set("roundEnd", {
+               wire: tt,
+               lobbyAt: "roundEnd" === tt[0] ? performance.now() + tt[9] : 0
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L416-L419` → after: `L446-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L446-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L446-L467) · [Before (L416-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L416-L419)

```diff
-       close() {
-         this.preview.close();
-         for (const ee of this.placed) null === ee || void 0 === ee || ee.remove();
-         this.placed = []
+       receiveHud(tt) {
+         var pt;
+         const ht = this.get("hud"),
+           Lt = (null === (pt = ht.wire) || void 0 === pt ? void 0 : pt[0]) === tt[0];
+         if (ht.wire && !Lt && "lobby" === tt[0]) {
+           for (const tt of yt) this.set(tt, null);
+           this.set("eliminations", [])
+         }
+         const Rt = new Map(Lt && ht.wire ? ht.wire[6].map(((tt, pt) => {
+             let [Lt] = tt;
+             return [Lt, ht.scheduleAt[pt]]
+           })) : []),
+           [At, bt] = tt[7];
+         this.set("hud", {
+           wire: tt,
+           scheduleAt: tt[6].map((tt => {
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L421-L426` → after: `L469-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L469-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L469-L480) · [Before (L421-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L421-L426)

```diff
-       preload(ee) {
-         const Qe = () => {};
-         ye("NPC").catch(Qe);
-         for (const {
-             YL: je,
-             cosmetics: le
+       receiveEvent(tt) {
+         switch (tt[0]) {
+           case "finalKill":
+             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(tt)]);
+             break;
+           case "bedDestroyed":
+             this.set("bedDestroyed", this.entry(tt));
+             break;
+           case "teamEliminated": {
+             const pt = this.entry(tt);
+             this.set("teamEliminated", pt), this.set("eliminations", [...this.get("eliminations"), pt]);
+             break
```

#### 31. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L428-L447` → after: `L482-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L482-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L482-L490) · [Before (L428-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L428-L447)

```diff
-           of ee) null !== je && Ie(je).catch(Qe), he(Ce().KN, le).catch(Qe)
-       }
-       place() {
-         const {
-           figures: ee,
-           shown: Qe
-         } = this.view, je = ee.map(((je, le) => {
-           var Me;
-           const ae = null !== (Me = this.placed[le]) && void 0 !== Me ? Me : null;
-           if (!Qe[le]) return null === ae || void 0 === ae || ae.remove(), null;
-           const Re = (ne = (le + .5) / ee.length, Ye = this.aspect, (.5 - ne) * He() * Ye);
-           var ne, Ye;
-           return null !== ae && ae.figure === je && ae.x === Re ? ae : (null === ae || void 0 === ae || ae.remove(), {
-             figure: je,
-             x: Re,
-             remove: be(je, Re)
- ... (4 more removed lines; see GitHub link above)
+           case "upgrade":
+             this.set("upgrade", this.entry(tt));
+             break;
+           case "alarm":
+             this.set("alarm", this.entry(tt));
+             break;
+           case "death":
+             this.set("death", this.entry(tt))
+         }
```

#### 32. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L452` → after: `L498-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L498-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L498-L519) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L452)

```diff
-       return new ke(ee, se)
+       let {
+         store: pt,
+         votes: ht
+       } = tt;
+       const Lt = (0, Dt.g)(pt, "lobby");
+       if ("lobby" !== Lt.wire[0]) return null;
+       const Rt = Lt.wire;
+       return (0, Ct.jsx)(xt.e, {
+         status: (0, Ct.jsx)(zt, {
+           wire: Rt,
+           startsAt: Lt.startsAt
+         }),
+         cards: Rt[7].length > 0 && (0, Ct.jsx)(Vt.c, {
+           maps: Rt[7],
+           myVoteWeight: Rt[8],
+           mapAdd: Rt[9],
+ ... (6 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L456` → after: `L564-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L564-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L564-L593) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L456)

```diff
-       return new Oe(ee)
+       let {
+         moments: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ot.A)(), {
+         isTouchScreen: Lt
+       } = (0, Ot.l)(["isTouchScreen"]), {
+         bedLost: Rt,
+         stamp: At
+       } = pt;
+       return (0, Ct.jsxs)(Ct.Fragment, {
+         children: [null !== Rt && (0, Ct.jsx)("div", {
+           className: "BedwarsBedLostEdge"
+         }, Rt), null !== At && (0, Ct.jsx)(pp.b, {
+           place: Lt ? "BelowCrosshair" : "OverHotbar",
+ ... (14 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L460-L484` → after: `L597-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L597-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L597-L618) · [Before (L460-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L460-L484)

```diff
-       return new ke(ee, de)
-     }
-   },
-   42788: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => ie
-     });
-     var le = je(41061),
-       Me = je(41175),
-       ae = je(41160),
-       Re = je(41077),
-       ne = je(41069);
- 
-     function Ye(ee) {
-       return `\n\t\t\t\t${(0,ne.s)(ee,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
- ... (9 more removed lines; see GitHub link above)
+       let {
+         myTeam: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ot.A)();
+       return (0, Ct.jsxs)("div", {
+         className: "BedwarsBedLostBanner",
+         children: [(0, Ct.jsxs)("div", {
+           className: "BedwarsBedLostTitle FullyFancyText",
+           children: [(0, Ct.jsx)("span", {
+             className: "BedwarsBedLostItem",
+             children: (0, Ct.jsx)(Yt.e, {
+               itemName: (0, Mt.h)(pt),
+               amount: 0
+             })
+ ... (6 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L487-L491` → after: `L621-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L621-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L621-L664) · [Before (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L487-L491)

```diff
-     function re(ee, Qe) {
-       let je = (0, ne.pb)(ee, "skele" + (Qe - 1));
-       for (let Me = Qe - 2; Me >= 0; Me--) je = (0, ne.jb)(ee, `boneIdx == ${Me}`, (0, ne.pb)(ee, `skele${Me}`), je);
-       const le = "bone.yz + rotate(bone.x) * pivot - pivot";
-       return `\n\t\t\t\t${(0,ne.w)(ee,"int","boneIdx",(0,ne.lb)(ee,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,ne.w)(ee,"vec3","bone",je)}\n\t\t\t\t${(0,ne.w)(ee,"vec2","pivot",(0,ne.k)(ee,"vec2","0.0",`${(0,ne.vb)(ee,"position")}.z`))}\n\t\t\t\t${(0,ne.T)(ee)?`positi … [truncated]
+     function Rp(tt) {
+       let {
+         hud: pt,
+         wire: ht,
+         moments: Rt
+       } = tt;
+       const [At, bt] = (0, Lt.useState)(null), [Ut, Gt] = (0, Lt.useState)(null), {
+         top: et
+       } = (0, Jt.r)(Ut, At);
+       (0, tp.d)(Ut, et);
+       const [, , , kt, , mt, Tt, Ot] = ht, rt = "scheduled" === Ot[0] && (0 === Tt.length || pt.shrinkAt < pt.scheduleAt[0]);
+       return (0, Ct.jsxs)("div", {
+         ref: bt,
+         className: "BedwarsTopHud",
+         style: null === et ? void 0 : {
+           top: et
+ ... (28 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L495-L512` → after: `L668-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L668-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L668-L683) · [Before (L495-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L495-L512)

```diff
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,ne.k)(ee,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
-     }
-     const Ke = {
-         x: 0,
-         y: 0,
-         z: 0,
-         wK(ee, Qe) {
-           return this.x = ee[Qe], this.y = ee[Qe + 1], this.z = ee[Qe + 2], this
-         }
-       },
-       ie = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (ee, Qe) => ({
-           ...(0, le.b)("CAPE"),
- ... (2 more removed lines; see GitHub link above)
+       let {
+         team: pt,
+         mine: ht,
+         flashing: Lt
+       } = tt;
+       const {
+         t: Rt
+       } = (0, ot.A)(), {
+         isTouchScreen: At
+       } = (0, Ot.l)(["isTouchScreen"]), [bt, Ut, Gt, kt, mt] = pt, Tt = "gone" !== Ut;
+       return (0, Ct.jsxs)("div", {
+         className: et()("BedwarsTeamChip", {
+           Mine: ht,
+           Out: mt,
+           NoBed: !Tt && !mt,
+           Flash: Lt
```

#### 37. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L514-L634` → after: `L685-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L685-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L685-L711) · [Before (L514-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L514-L634)

```diff
-         getUniforms(ee) {
-           return (0, ae.d)(function(ee) {
-             const Qe = [];
-             for (let je = 0; je < ee; je++) Qe.push({
-               name: `skele${je}`,
-               type: "highp vec3"
-             });
-             return Qe
-           }(this.skeleLen), "vertex", ee)
-         },
-         bind(ee) {
-           for (let Qe = 0; Qe < this.skeleLen; Qe++) ee.updateVector3(`skele${Qe}`, Ke.wK(this.skele, 3 * Qe))
-         },
-         uniformsVersion() {
-           return this.bonesVersion
-         },
- ... (105 more removed lines; see GitHub link above)
+         style: (0, Mt.k)(bt),
+         children: [mt && (0, Ct.jsx)(Kt.e, {
+           name: "xmark",
+           className: "BedwarsTeamChipX"
+         }), !mt && Tt && (0, Ct.jsx)("span", {
+           className: "BedwarsTeamChipBed",
+           children: (0, Ct.jsx)(Yt.e, {
+             itemName: (0, Mt.h)(bt),
+             amount: 0
+           })
+         }), !mt && !Tt && (0, Ct.jsx)("span", {
+           className: "BedwarsTeamChipCount",
+           children: Gt
+         }), !mt && kt > 1 && (0, Ct.jsx)("span", {
+           className: "BedwarsTeamChipPips",
+           children: Array.from({
+ ... (11 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L638` → after: `L715-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L715-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L715-L741) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L638)

```diff
-       ee !== ae && (ae = ee, le.i.iK(Me, ee))
+       let {
+         phase: pt,
+         endsAt: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, ot.A)(), Rt = (0, Bt.l)(ht), At = (0, Mt.u)(pt);
+       return (0, Ct.jsxs)("div", {
+         className: et()("BedwarsPhaseChip SmallTextBold", {
+           Red: "bedsGone" === pt,
+           Pulse: Rt <= 10
+         }),
+         children: [null !== At && (0, Ct.jsx)("span", {
+           className: "BedwarsPhaseItem",
+           children: (0, Ct.jsx)(Yt.e, {
+             itemName: At,
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L641-L642` → after: `L744-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L744-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L744-L763) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L641-L642)

```diff
-     function Ye(ee, Qe) {
-       return null !== ee && null !== Qe && ee > Qe
+     function Up(tt) {
+       let {
+         endsAt: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, ot.A)(), Lt = (0, Bt.l)(pt);
+       return (0, Ct.jsxs)("div", {
+         className: et()("BedwarsPhaseChip Red SmallTextBold", {
+           Pulse: 0 !== pt && Lt <= 10
+         }),
+         children: [(0, Ct.jsx)(Kt.e, {
+           name: "triangle-exclamation",
+           className: "BedwarsPhaseIcon"
+         }), (0, Ct.jsx)("span", {
+           children: ht(0 === pt ? `${Mt.g}arenaCollapsing` : `${Mt.g}arenaCollapse`)
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L667-L671` → after: `L766-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L766-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L766-L795) · [Before (L667-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L667-L671)

```diff
-     function me(ee, Qe) {
-       return Object.assign((function(ee, je, le, Me) {
-         return Qe(this.featureState, ee, je, le, Me)
-       }), {
-         pK: ee
+     function Gp(tt) {
+       let {
+         toast: pt
+       } = tt;
+       const {
+         accent: ht,
+         iconItem: Lt,
+         icon: Rt = "arrow-up",
+         title: At,
+         sub: bt
+       } = pt, Ut = "team" in ht ? ht.team : null;
+       return (0, Ct.jsxs)("div", {
+         className: et()("BedwarsToast SmallTextBold", "tone" in ht ? ht.tone : "Team"),
+         style: null === Ut ? void 0 : (0, Mt.k)(Ut),
+         children: [null !== Lt && (0, Ct.jsx)("span", {
+           className: "BedwarsToastItem",
+ ... (14 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L676-L684` → after: `L815-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L815-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L815-L837) · [Before (L676-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L676-L684)

```diff
-       const Qe = class extends we.c {
-           constructor(Qe, je) {
-             const le = (0, Ne.fb)(Qe),
-               Me = le && (0, Ne.w)(le, ee.name);
-             for (var ae = arguments.length, Re = new Array(ae > 2 ? ae - 2 : 0), ne = 2; ne < ae; ne++) Re[ne - 2] = arguments[ne];
-             super(Qe, ee.name, ee.priority, Me ? Me.defines : ee.defines(...Re), !1), this.featureState = void 0, this.featureState = je, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ne.A)(this._material, ee, this.featureState, this._pluginDefineNames)
-           }
-           getClassName() {
-             return ee.className
+       let {
+         currencies: pt
+       } = tt;
+       const [ht, Rt] = (0, Lt.useState)(null), [At, bt] = (0, Lt.useState)(null), Ut = function(tt, pt) {
+         const [ht, Rt] = (0, Lt.useState)(!1);
+         return (0, Lt.useLayoutEffect)((() => {
+           const ht = null === tt || void 0 === tt ? void 0 : tt.closest(".BottomScreenStatBarList");
+           if (!tt || !pt || !ht) return;
+           const Lt = () => {
+             const Lt = ht.getBoundingClientRect(),
+               At = ht.querySelector(".BottomScreenStatBarWrapper"),
+               bt = Lt.left + pt.getBoundingClientRect().width,
+               Ut = At ? At.getBoundingClientRect().left - 8 : Lt.right;
+             Rt(Ut - bt < tt.scrollWidth)
+           };
+           Lt();
+ ... (7 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L686-L687` → after: `L839-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L839-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L839-L859) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L686-L687)

```diff
-           isCompatible(ee) {
-             return ee === Pe.c.GLSL || ee === Pe.c.WGSL
+         }), [tt, pt]), (0, Lt.useEffect)((() => (document.body.classList.toggle(Tp, ht), () => {
+           document.body.classList.remove(Tp)
+         })), [ht]), ht
+       }(ht, At), Gt = function(tt) {
+         const pt = (0, ft.h)("inventory", Mt.q),
+           ht = (0, Lt.useRef)(!1);
+         null === pt ? ht.current = !1 : !ht.current && (0, Mt.t)(tt, pt) && (ht.current = !0);
+         const Rt = ht.current ? pt : null;
+         return (0, Lt.useMemo)((() => (0, Mt.A)(tt, Rt)), [tt, Rt])
+       }(pt), mt = function(tt) {
+         var pt, ht;
+         const {
+           openEverythingMenuName: Rt
+         } = (0, Ot.l)(["openEverythingMenuName"]), At = Rt === kt.q.SHOP, [bt, Ut] = (0, Lt.useState)([]), Gt = (0, Lt.useRef)({}), et = (0, Lt.useRef)({}), mt = (0, Lt.useRef)(0);
+         (0, Lt.useEffect)((() => {
+           let pt = !1;
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L689-L702` → after: `L861-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L861-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L861-L923) · [Before (L689-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L689-L702)

```diff
-         },
-         je = (0, fe.g)(ee);
-       for (const [le, Me] of Object.entries(fe.d)) {
-         const ae = ee[le];
-         if (ae) {
-           const ee = je[le];
-           Object.defineProperty(Qe.prototype, Me, {
-             value: me(ae, ee),
-             writable: !0,
-             configurable: !0
-           })
-         }
-       }
-       return Qe
+           pt && (window.clearTimeout(mt.current), mt.current = window.setTimeout((() => {
+             const tt = performance.now(),
+               pt = Mt.d.flatMap((pt => {
+                 var ht;
+                 const Lt = null !== (ht = et.current[pt]) && void 0 !== ht ? ht : 0;
+                 return Lt > 0 ? [{
+                   id: Op++,
+                   currency: pt,
+                   amount: Lt,
+                   until: tt + 1200
+                 }] : []
+               }));
+             et.current = {}, Ut((ht => [...ht.filter((pt => {
+               let {
+                 until: ht
+               } = pt;
+ ... (47 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L704-L707` → after: `L925-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L925-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L925-L931) · [Before (L704-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L704-L707)

```diff
-     class ce extends(pe(ne.b)) {}
-     var ve = je(44253),
-       Se = je(45565),
-       he = je(45572);
+     var Kp = ht(40850),
+       ip = ht(43706);
+     const qp = {
+       shown: null,
+       waiting: []
+     };
+     let op = 1;
```

#### 45. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L709-L716` → after: `L933-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L933-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L933-L941) · [Before (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L709-L716)

```diff
-     function Ge(ee, Qe, je) {
-       return (0, he.f)(je, Qe.urls, (() => async function(ee, Qe, je) {
-         const {
-           width: le
-         } = ee[0].getSize(), Me = ee.map(((ee, je) => {
-           var Me;
-           const ae = Math.round(ee.getSize().height / le),
-             Re = null === Qe || void 0 === Qe ? void 0 : Qe[je];
+     function Ip(tt) {
+       var pt, ht;
+       const {
+         t: Rt
+       } = (0, ot.A)(), At = (0, Qt.k)(), bt = (0, Qt.e)(), [Ut, Gt] = (0, Lt.useState)(qp), et = (0, Lt.useRef)(0), [, kt] = (0, Lt.useReducer)((tt => tt + 1), 0), [mt, Tt] = (0, Lt.useState)(new Map), [Ot, rt] = (0, Lt.useState)(null), [Kt, it] = (0, Lt.useState)(null), qt = (0, … [truncated]
+       qt.current ??= Qp(tt.get("hud"));
+       const It = tt => {
+         const pt = performance.now();
+         Gt((ht => function(tt, pt) {
```

#### 46. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L718-L719` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L943-L944) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L718-L719)

```diff
-             pixels: Re && Re.byteLength === le * le * ae * 4 ? Re : null !== (Me = Fe.get(ee.getInternalTexture())) && void 0 !== Me ? Me : ee._readPixelsSync(),
-             layers: ae
+             ...tt,
+             waiting: [...tt.waiting, pt].slice(-4)
```

#### 47. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L721-L725` → after: `L946-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L946-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L946-L987) · [Before (L721-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L721-L725)

```diff
-         })), ae = Math.min(je.Dw().getCaps().texture2DArrayMaxLayerCount, 256), ne = (0, he.c)(Me, le, ae).map((ee => {
-           let {
-             pixels: Qe,
-             layers: Me
-           } = ee;
+         }(ht, {
+           ...tt,
+           id: op++,
+           at: pt
+         })))
+       };
+       (0, Kp.b)((() => {
+         const tt = performance.now(),
+           pt = et.current <= tt;
+         et.current = tt + 4e3, pt && kt()
+       }));
+       const Yt = tt => {
+           Tt((pt => new Map(pt).set(tt, performance.now() + 1600)))
+         },
+         Bt = (0, Lt.useRef)(null);
+       (0, ft.b)("localPlayerAliveSet", (pt => {
+ ... (26 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L727-L728` → after: `L989-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L989-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L989-L993) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L727-L728)

```diff
-             atlas: new Se.e(Qe, le, le, Me, ve.b.TEXTUREFORMAT_RGBA, je, !0, !1, Re.c.NEAREST_NEAREST_MIPLINEAR),
-             layers: Me
+             shown: {
+               toast: pt,
+               until: pt.at + 3e3
+             },
+             waiting: tt.waiting
```

#### 49. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L730-L762` → after: `L995-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L995-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L995-L1118) · [Before (L730-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L730-L762)

```diff
-         }));
-         return ee.forEach(((ee, Qe) => {
-           const le = ee.getInternalTexture();
-           Fe.has(le) || (! function(ee, Qe) {
-             const je = Qe.createRawTexture(new Uint8Array(4), 1, 1, ve.b.TEXTUREFORMAT_RGBA, !1, !1, Re.c.NEAREST_SAMPLINGMODE);
-             ee._hardwareTexture.release(), Qe.unbindAllTextures(), je._swapAndDie(ee, !1)
-           }(le, je.Dw()), Fe.set(le, Me[Qe].pixels))
-         })), ne
-       }(ee, Qe.pixels, je)))
-     }
-     const Fe = new WeakMap;
-     var ge = je(41717);
-     class te extends(pe(Ye.g)) {
-       constructor(ee, Qe) {
-         super(ee, Qe), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Qe.textures.map((ee => ee.mirror)), Qe.useWebGL2 && !Qe.imagesPerAtlas.length && Qe.textureAtlases.splice(0, Qe.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ee … [truncated]
-           ee.onLoadObservable.add((ee => {
- ... (17 more removed lines; see GitHub link above)
+         }(tt, Kt)))
+       })), (0, Et.e)(Nt("bedDestroyed"), (tt => {
+         if (!tt) return;
+         const [, pt, ht, , Lt, , bt] = tt.wire;
+         bt ? rt({
+           until: performance.now() + 2500,
+           value: tt.seq
+         }) : (Yt(pt), "phase" !== ht && It({
+           accent: {
+             team: pt
+           },
+           iconItem: (0, Mt.h)(pt),
+           title: Rt(`${Mt.g}bedDestroyed`, {
+             team: (0, Mt.j)(Rt, pt)
+           }),
+           sub: "" === Lt ? "" : Rt(`${Mt.g}byPlayer`, {
+ ... (108 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L765-L781` → after: `L1121-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1121-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1121-L1127) · [Before (L765-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L765-L781)

```diff
-     var Be = je(45576),
-       ze = je(44725),
-       Le = je(40907),
-       Te = je(45580),
-       Ue = je(44852),
-       qe = je(44718),
-       Je = je(45523),
-       We = je(41346),
-       Ce = je(45583);
-     class ye extends Be.b {
-       getData() {
-         return null
-       }
-       _rebuild() {}
-       restore() {
-         super._rebuild()
- ... (1 more removed lines; see GitHub link above)
+ 
+     function Qp(tt) {
+       var pt, ht;
+       return new Map((null !== (pt = null === (ht = tt.wire) || void 0 === ht ? void 0 : ht[6]) && void 0 !== pt ? pt : []).map(((pt, ht) => {
+         let [Lt] = pt;
+         return [Lt, tt.scheduleAt[ht]]
+       })))
```

#### 51. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L783-L811` → after: `L1129-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1129-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1129-L1183) · [Before (L783-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L783-L811)

```diff
-     const Ie = {
-       Mesh: Te.e,
-       TransformNode: Je.c,
-       AK: Be.b,
-       VertexBuffer: Be.d,
-       BoundingInfo: ze.d,
-       Qf: Le.Qf,
-       ArenaBuffer: ye,
-       SubMesh: qe.e,
-       VertexData: Ue.b,
-       MirroredGeometry: Ce.b,
-       meshFromArrays: Ce.e,
-       plainMeshFromArrays: Ce.i
-     };
-     (0, We.h)(Ie);
-     var He = je(41186);
- ... (13 more removed lines; see GitHub link above)
+ 
+     function Yp(tt) {
+       let {
+         store: pt
+       } = tt;
+       const ht = (0, Dt.g)(pt, "hud"),
+         Rt = (0, Qt.g)(),
+         At = Ip(pt),
+         {
+           t: bt
+         } = (0, ot.A)();
+       ! function(tt, pt) {
+         (0, Lt.useEffect)((() => (0, St.r)({
+           mark: (ht, Lt) => function(tt, pt, ht, Lt) {
+             const Rt = null === pt.victim.id ? (0, Mt.v)(pt.withItem) : null;
+             if (null !== Rt) return {
+ ... (39 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L814-L815` → after: `L1189-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1189-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1189-L1194) · [Before (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L814-L815)

```diff
-     function be(ee, Qe) {
-       if (!(Qe instanceof le.StandardMaterial) || Qe.specularTexture) return;
+     function Cp(tt) {
+       var pt;
+       let {
+         store: ht,
+         state: Lt
+       } = tt;
```

#### 53. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L817-L860` → after: `L1196-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1196-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1196-L1255) · [Before (L817-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L817-L860)

```diff
-         r: je,
-         g: Me,
-         b: ae
-       } = Qe.specularColor;
-       0 === je && 0 === Me && 0 === ae && (ee.SPECULARTERM = !1)
-     }(0, oe.f)({
-       disableUnusedSpecularTerm: be
-     });
-     var de = je(41113),
-       ke = je(41354);
-     const Oe = new RegExp(`^#define ${re.e}\\s*$`, "m");
-     class Xe extends(pe(re.i)) {
-       constructor(ee, Qe) {
-         super(ee, Qe), this.sw = !1, Qe.ditherOnlyWhileFading && (ke.e.add(ee), this.prewarmDitherTwins(ee))
-       }
-       prewarmDitherTwins(ee) {
- ... (28 more removed lines; see GitHub link above)
+         t: Rt
+       } = (0, ot.A)(), At = (0, Qt.k)(), bt = (0, ip.g)((0, Dt.g)(ht, "death"), Lt.alive), Ut = (0, Dt.g)(ht, "hud").wire, Gt = dt(ht);
+       (0, Dp.d)(Lt.showing);
+       const [, kt = "other", mt = "", Tt = "", Ot = "", rt = "", ft = []] = null !== bt && void 0 !== bt ? bt : [], Kt = "player" === kt && "" !== mt, it = null === Ut || void 0 === Ut || null === (pt = Ut[5].find((tt => {
+         let [pt] = tt;
+         return pt === Ut[3]
+       }))) || void 0 === pt ? void 0 : pt[1], qt = Kt && (0, Ct.jsxs)(Ct.Fragment, {
+         children: [rt && (0, Ct.jsxs)(Ct.Fragment, {
+           children: [(0, Ct.jsx)("span", {
+             className: "BedwarsDeathItem",
+             children: (0, Ct.jsx)(Yt.e, {
+               itemName: rt,
+               amount: 0
+             })
+           }), (0, Ct.jsx)("span", {
+             children: rt
+ ... (44 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L865-L894` → after: `L1258-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1258-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1258-L1544) · [Before (L865-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L865-L894)

```diff
-     function Ve(ee, Qe) {
-       Ee.set(ee, Qe)
-     }
-     Ve(ne.b, ce), Ve(Ye.g, te), Ve(re.i, Xe), Ve(oe.g, se), Ve(Ke.b, xe), (0, ie.d)({
-       create: (ee, Qe) => {
-         const je = new le.StandardMaterial(ee.name, Qe);
-         return (0, de.p)(ee, je), je.detailMap._pluginDefineNames
-       },
-       write: (ee, Qe, je) => {
-         (0, de.P)(ee.mirror, Qe, je)
-       },
-       addFeature: (ee, Qe, je) => {
-         const le = Ee.get(Qe.feature);
-         if (!le) throw new Error(`${Qe.feature.name} has no plugin class (registerPluginClass)`);
-         new le(ee.mirror, Qe.state, ...je)
-       },
- ... (14 more removed lines; see GitHub link above)
+     function jp(tt) {
+       let {
+         loss: [pt, ht, Lt]
+       } = tt;
+       const {
+         t: Rt
+       } = (0, ot.A)();
+       return (0, Ct.jsxs)("span", {
+         className: "BedwarsDeathChip SmallTextBold",
+         children: ["" !== Lt && (0, Ct.jsx)("span", {
+           className: "BedwarsDeathItem",
+           children: (0, Ct.jsx)(Yt.e, {
+             itemName: `${Lt} ${pt}`,
+             amount: 0
+           })
+         }), Rt(`${jt}tool_${pt}`), ": ", (0, Ct.jsx)("s", {
+ ... (271 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L896-L899` → after: `L1546-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1546-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1546-L1591) · [Before (L896-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L896-L899)

```diff
-         const oe = {},
-           Ke = new Promise(((ee, Qe) => {
-             oe.onLoad = ee, oe.onError = (ee, je) => {
-               Qe(new Error(`${Ye.context}: ${(null===je||void 0===je?void 0:je.message)||ee||"Failed to load texture"}`))
+       }), [Rt]), (0, Ct.jsx)(np, {
+         store: Rt
+       })
+     }
+ 
+     function wp(tt) {
+       return (0, Ct.jsxs)(Ct.Fragment, {
+         children: [(0, Ct.jsx)(Yp, {
+           ...tt
+         }), (0, Ct.jsx)(Np, {
+           ...tt
+         }), (0, Ct.jsx)(ct, {
+           ...tt
+         })]
+       })
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L916-L950` → after: `L1594-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1594-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1594-L1601) · [Before (L916-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L916-L950)

```diff
-           Pe = new Re.c(null, Qe, Ne);
-         de.s.set(Pe, Ke), Object.assign(Pe, re), Pe.updateURL(le, we);
-         const me = Pe.getInternalTexture();
-         me && (me.label = fe), ee.uvSet = Pe.coordinatesIndex, ee.matrix.set((0, de.H)(Pe)), (0, Ae.J)(ee, Pe)
-       },
-       cube: (ee, Qe, je) => {
-         let {
-           rootUrl: le,
-           files: ae,
-           noMipmap: ne,
-           luminance: Ye
-         } = je;
-         const {
-           samplingMode: re
-         } = ee.sampler, oe = re === (0, Ae.z)(ne) ? null : () => {
-           (0, de.G)(Ke, re)
- ... (19 more removed lines; see GitHub link above)
+           onPlayerAltAction: (tt, pt, ht, Lt, Rt, At) => {
+             ((tt, pt) => {
+               if (!pt || "Mesh" !== Gt.getEntityType(pt)) return;
+               const ht = Gt.getEntityName(pt);
+               "Upgrades" === ht ? Gt.openShop(tt, !1, "Upgrades") : "Items" === ht && Gt.openShop(tt, !1, "Recommended")
+             })(tt, At)
+           }
+         }
```

#### 57. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L954` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1604) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L954)

```diff
-   45583: (ee, Qe, je) => {
+   37485: (tt, pt, ht) => {
```

#### 58. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L956-L958` → after: `L1606-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1606-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1606-L1618) · [Before (L956-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L956-L958)

```diff
-       b: () => oe,
-       e: () => Ke,
-       i: () => ie
+       A: () => it,
+       d: () => At,
+       g: () => Rt,
+       h: () => Ut,
+       i: () => mt,
+       j: () => et,
+       k: () => bt,
+       o: () => rt,
+       q: () => ft,
+       t: () => qt,
+       u: () => Tt,
+       v: () => Gt,
+       y: () => kt
```

#### 59. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L960-L1055` → after: `L1620-L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1620-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1620-L1627) · [Before (L960-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L960-L1055)

```diff
-     var le = je(45576),
-       Me = je(44487),
-       ae = je(44725),
-       Re = je(44859),
-       ne = je(45580),
-       Ye = je(44852),
-       re = je(41238);
-     class oe extends Re.b {
-       constructor() {
-         super(...arguments), this.model = null, this.onGeometryUpdated = (ee, Qe) => {
-           this.releaseUnlessInstanced(Qe)
-         }, this.onLinked = null
-       }
-       link(ee) {
-         var Qe;
-         (0, re.i)(ee), this.model = ee, null === (Qe = this.onLinked) || void 0 === Qe || Qe.call(this, ee)
- ... (80 more removed lines; see GitHub link above)
+     var Lt = ht(432);
+     const Rt = "bedwarsHud:",
+       At = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function bt(tt) {
+       if ("" !== tt) return {
+         "--team": (0, Lt.Z)(tt),
+         "--teamText": (0, Lt._)(tt)
```

#### 60. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1057-L1058` → after: `L1629-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1629-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1629-L1669) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L1057-L1058)

```diff
-       release() {
-         this.model && ((0, re.r)(this.model), this.model = null)
+     }
+ 
+     function Ut(tt) {
+       return `${(0,Lt.X)(tt)} Bed`
+     }
+ 
+     function Gt(tt) {
+       const pt = /^_?(\w+) Bed$/.exec(tt);
+       return pt ? (0, Lt.O)(pt[1]) : null
+     }
+ 
+     function et(tt, pt) {
+       return tt(`${Rt}team_${pt}`)
+     }
+ 
+     function kt(tt, pt) {
+ ... (25 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1063-L1077` → after: `L1675-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1675-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1675-L1685) · [Before (L1063-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L1063-L1077)

```diff
-       let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ne.e(ee, je);
-       const Me = (0, re.h)(Qe),
-         {
-           positions: ae,
-           normals: Ke,
-           uvs: ie,
-           indices: Ae,
-           named: we = {}
-         } = Qe,
-         fe = new Ye.b;
-       fe.positions = ae, fe.normals = null !== Ke && void 0 !== Ke ? Ke : null, fe.uvs = null !== ie && void 0 !== ie ? ie : null, fe.indices = Ae;
-       const Ne = new oe(Re.b.RandomId(), je, fe, !1, le);
-       for (const {
-           kind: Re,
-           components: ne
+       return Ot.has(pt) ? tt(`${Rt}upgrade_${pt}`, {
+         level: (0, Lt.P)(ht)
+       }) : tt("alarm" === pt && ht >= 2 ? `${Rt}upgrade_recallAlarm` : `${Rt}upgrade_${pt}`)
+     }
+ 
+     function ft(tt) {
+       return tt.chest ? null : At.map((pt => {
+         let ht = 0;
+         for (const Rt of tt.player) {
+           var Lt;
+           if ((null === Rt || void 0 === Rt ? void 0 : Rt.name) === pt) ht += null !== (Lt = Rt.amount) && void 0 !== Lt ? Lt : 1
```

#### 62. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1079-L1080` → after: `L1687-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1687-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1687-L1688) · [Before (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L1079-L1080)

```diff
-         of Me.vertexAttributes) Re in we && le.setVerticesData(Re, we[Re], !1, ne);
-       return Ne.link(Me), le
+         return ht
+       })).join(",")
```

#### 63. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1083-L1097` → after: `L1691-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1691-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1691-L1711) · [Before (L1083-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L1083-L1097)

```diff
-     function ie(ee, Qe, je) {
-       let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Me = new ne.e(ee, je),
-         {
-           positions: ae,
-           normals: Re,
-           uvs: re,
-           indices: oe
-         } = Qe;
-       return Object.assign(new Ye.b, {
-         positions: ae,
-         normals: Re,
-         uvs: re,
-         indices: oe
-       }).applyToMesh(Me, le), Me
+     function Kt(tt) {
+       return tt.split(",").map(Number)
+     }
+ 
+     function it(tt, pt) {
+       const ht = null === pt ? void 0 : Kt(pt);
+       return Object.fromEntries(At.map(((pt, Lt) => {
+         var Rt;
+         const At = tt[pt],
+           bt = null !== (Rt = null === At || void 0 === At ? void 0 : At.amount) && void 0 !== Rt ? Rt : 0,
+           Ut = null === At || void 0 === At ? void 0 : At.inventoryAmount;
+         return [pt, ht && void 0 !== Ut ? Math.max(0, bt + ht[Lt] - Ut) : bt]
+       })))
+     }
+ 
+     function qt(tt, pt) {
+ ... (5 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1100-L1121` → after: `L1714-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1714-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1714-L1733) · [Before (L1100-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L1100-L1121)

```diff
-   45572: (ee, Qe, je) => {
-     function le(ee, Qe, je) {
-       const le = Qe * Qe * 4,
-         Me = ee[0].layers,
-         ae = Me * (ee.length - 1) + ee[ee.length - 1].layers,
-         Re = new Uint8Array(ae * le);
-       ee.forEach(((Qe, je) => {
-         const ae = je + 1 < ee.length ? Math.min(Qe.layers, Me) : Qe.layers;
-         Re.set(new Uint8Array(Qe.pixels.buffer, Qe.pixels.byteOffset, ae * le), je * Me * le)
-       }));
-       const ne = Math.max(1, Math.min(ae, je || ae));
-       if (ne === ae) return [{
-         pixels: Re,
-         layers: ae
-       }];
-       const Ye = [];
- ... (6 more removed lines; see GitHub link above)
+   42245: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Ut
+     });
+     var Lt = ht(432),
+       Rt = ht(41070),
+       At = ht(6379);
+     const bt = ["Leaf Bed", "_Leaf Bed Head", ...Lt.Tc.flatMap((tt => [`${tt} Bed`, `_${tt} Bed Head`, `${tt} Strongbed`, `_${tt} Strongbed Head`]))];
+ 
+     function Ut() {
+       let tt;
+       return {
+         onCreate(pt) {
+           tt = pt
+         },
+         altVetoBlocks: bt,
+ ... (4 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1126-L1127` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1739) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L1126-L1127)

```diff
-       c: () => le,
-       f: () => ae
+       b: () => Ut
```

#### 66. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1129` → after: `L1741-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1741-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1741-L1744) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L1129)

```diff
-     const Me = new WeakMap;
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(40774),
+       bt = ht(1504);
```

#### 67. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1131-L1145` → after: `L1746-L3013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1746-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/192.js#L1746-L3013) · [Before (L1131-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/192.js#L1131-L1145)

```diff
-     function ae(ee, Qe, je) {
-       var le, ae;
-       const Re = null !== (le = Me.get(ee)) && void 0 !== le ? le : new Map;
-       Me.set(ee, Re);
-       const ne = null !== (ae = Re.get(Qe[0])) && void 0 !== ae ? ae : [];
-       Re.set(Qe[0], ne);
-       const Ye = ne.find((ee => ee.urls.length === Qe.length && ee.urls.every(((ee, je) => ee === Qe[je]))));
-       if (Ye) return Ye.built;
-       const re = {
-         urls: [...Qe],
-         built: je()
-       };
-       return ne.push(re), re.built.catch((() => {
-         ne.splice(ne.indexOf(re), 1)
-       })), re.built
+     function Ut(tt) {
+       let {
+         place: pt,
+         hidden: ht = !1,
+         children: Lt
+       } = tt;
+       return "OverHotbar" !== pt ? (0, bt.jsx)("div", {
+         className: Rt()("ClientGameCentreSlot", pt, {
+           Hidden: ht
+         }),
+         children: Lt
+       }) : (0, bt.jsx)(At.i, {
+         children: (0, bt.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, bt.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+ ... (1252 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193, 254];
+ export const ids = [193, 259];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   39883: (ee, Qe, je) => {
+   40213: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L6-L8)

```diff
-       d: () => Ne,
-       h: () => Ae,
-       j: () => fe
+       b: () => Kt,
+       e: () => Ot,
+       g: () => ft
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L10)

```diff
-     var le = je(1315),
+     var Lt = ht(1330),
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L12-L18` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L12-L18) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L12-L18)

```diff
-       ae = je(4056),
-       Re = je(39888),
-       ne = je(39906),
-       Ye = je(1412),
-       re = je(39885),
-       oe = je(39898),
-       Ke = je(1515);
+       At = ht(4129),
+       bt = ht(40227),
+       Ut = ht(40247),
+       Gt = ht(1418),
+       et = ht(40222),
+       kt = ht(40239),
+       mt = ht(1504);
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L28)

```diff
-       } = (0, Ye.F)(), ne = (0, ae.j)(Qe), ie = Re.d.getDefinition(Qe);
+       } = (0, Gt.A)(), Ut = (0, At.k)(pt), Tt = bt.g.getDefinition(pt);
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L30)

```diff
-       const Ae = null === je ? ie.title : `${ie.title}\n${le("achievements:unlockedOn",{date:(0,oe.d)(Me.code,je)})}`;
+       const Ot = null === ht ? Tt.title : `${Tt.title}\n${Lt("achievements:unlockedOn",{date:(0,kt.d)(Rt.code,ht)})}`;
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L34)

```diff
-         children: (0, Ke.jsx)(re.d, {
+         children: (0, mt.jsx)(et.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L50)

```diff
-       } = (0, Ye.F)(), ae = null === je.achKey ? null : Re.d.getDefinition(je.achKey);
+       } = (0, Gt.A)(), At = null === ht.achKey ? null : bt.g.getDefinition(ht.achKey);
```

#### 10. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L65)

```diff
-         "aria-label": null !== (Qe = null === ae || void 0 === ae ? void 0 : ae.title) && void 0 !== Qe ? Qe : Me("achievements:secretTitle"),
+         "aria-label": null !== (pt = null === At || void 0 === At ? void 0 : At.title) && void 0 !== pt ? pt : Rt("achievements:secretTitle"),
```

#### 11. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L75)

```diff
-       return (0, Ke.jsx)(re.d, {
+       return (0, mt.jsx)(et.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L84)

```diff
-       return Re.d.getKnownKeys(ee)
+       return bt.g.getKnownKeys(tt)
```

#### 13. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L100)

```diff
-           length: le ? ne.f : Ye.length
+           length: Lt ? Ut.e : Gt.length
```

#### 14. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L103)

```diff
-             ne = null === le ? null : Re.d.getDefinition(le),
+             Ut = null === Lt ? null : bt.g.getDefinition(Lt),
```

#### 15. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L126)

```diff
-           }, null !== le && void 0 !== le ? le : `empty${Qe}`)
+           }, null !== Lt && void 0 !== Lt ? Lt : `empty${pt}`)
```

#### 16. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L131)

```diff
-   55243: (ee, Qe, je) => {
+   55666: (tt, pt, ht) => {
```

#### 17. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L136-L147` → after: `L136-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L136-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L136-L147) · [Before (L136-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L136-L147)

```diff
-     je(39875);
-     var le = je(69),
-       Me = je(39922),
-       ae = je(1412),
-       Re = je(45458),
-       ne = je(45466),
-       Ye = je(45460),
-       re = je(1638),
-       oe = je(45373),
-       Ke = je(45379),
-       ie = je(39909),
-       Ae = je(1515);
+     ht(40208);
+     var Lt = ht(64),
+       Rt = ht(40255),
+       At = ht(1418),
+       bt = ht(45820),
+       Ut = ht(45830),
+       Gt = ht(45824),
+       et = ht(1631),
+       kt = ht(45745),
+       mt = ht(45747),
+       Tt = ht(40250),
+       Ot = ht(1504);
```

#### 18. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L155-L156) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L155-L156)

```diff
-       const Me = (0, ie.h)({
-         ...(0, ie.c)(Qe),
+       const Rt = (0, Tt.d)({
+         ...(0, Tt.b)(pt),
```

#### 19. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L176)

```diff
-       } = (0, ae.F)(), re = (0, oe.e)(), ie = "loaded" === je.status ? je.response : null, we = (0, Ye.f)(ie, le), {
+       } = (0, At.A)(), et = (0, kt.d)(), Tt = "loaded" === ht.status ? ht.response : null, rt = (0, Gt.h)(Tt, Lt), {
```

#### 20. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L193)

```diff
-           }), fe && (0, Ae.jsx)(Re.d, {
+           }), ft && (0, Ot.jsx)(bt.b, {
```

#### 21. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L201)

```diff
-         }), fe && (0, Ae.jsx)(Ke.b, {
+         }), ft && (0, Ot.jsx)(mt.c, {
```

#### 22. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L208-L213` → after: `L208-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L208-L213) · [Before (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L208-L213)

```diff
-     var Ne = je(45424),
-       Pe = je(39883),
-       me = je(39898),
-       pe = je(39916),
-       ce = je(1768),
-       ve = je(45395);
+     var Kt = ht(45788),
+       it = ht(40213),
+       qt = ht(40239),
+       ot = ht(40252),
+       It = ht(1762),
+       Qt = ht(45765);
```

#### 23. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L223)

```diff
-       } = (0, ae.F)(), Re = Me.code, ne = (0, ve.e)(Qe.keys.join()), Ye = Qe.keys.length, re = Ye > 0, oe = (0, me.R)(le, Re, Qe.xp);
+       } = (0, At.A)(), bt = Rt.code, Ut = (0, Qt.i)(pt.keys.join()), Gt = pt.keys.length, et = Gt > 0, kt = (0, qt.L)(Lt, bt, pt.xp);
```

#### 24. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L231)

```diff
-           game: (0, me.v)(le, Qe.inGameScope)
+           game: (0, qt.t)(Lt, pt.inGameScope)
```

#### 25. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L236) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L236)

```diff
-         children: [Ye > 0 && (0, Ae.jsx)(ce.t, {
+         children: [Gt > 0 && (0, Ot.jsx)(It.m, {
```

#### 26. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L260)

```diff
-       const le = (0, ie.h)((0, ie.c)(Qe));
+       const Lt = (0, Tt.d)((0, Tt.b)(pt));
```

#### 27. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L264)

```diff
-         onClaim: ne.b,
+         onClaim: Ut.e,
```

#### 28. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L291-L292` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L291-L292) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L291-L292)

```diff
-       } = (0, ae.F)(), Ye = "loaded" === je.status ? je.response.achView : void 0;
-       if (null === Ye || Ye && !(0, pe.l)(Ye, le)) return null;
+       } = (0, At.A)(), Gt = "loaded" === ht.status ? ht.response.achView : void 0;
+       if (null === Gt || Gt && !(0, ot.n)(Gt, Lt)) return null;
```

#### 29. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L304)

```diff
-         }), Ye && ((null !== (Qe = Ye.achXp) && void 0 !== Qe ? Qe : 0) > 0 || (0, pe.k)(Ye) ? (0, Ae.jsx)(Fe, {
+         }), Gt && ((null !== (pt = Gt.achXp) && void 0 !== pt ? pt : 0) > 0 || (0, ot.k)(Gt) ? (0, Ot.jsx)(Mt, {
```

#### 30. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L307) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L307)

```diff
-           claim: re && (0, pe.f)(re),
+           claim: et && (0, ot.c)(et),
```

#### 31. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L329)

```diff
-       } = (0, ae.F)(), [we, fe] = (0, le.useState)(!1), ce = (0, Pe.j)(je.achShowcase), ve = (0, pe.h)(je), he = (0, pe.g)(ve.length), Ge = (0, pe.d)(je);
+       } = (0, At.A)(), [rt, ft] = (0, Lt.useState)(!1), It = (0, it.g)(ht.achShowcase), Qt = (0, ot.i)(ht), Bt = (0, ot.e)(Qt.length), Dt = (0, ot.b)(ht);
```

#### 32. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L332-L333` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L332-L333) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L332-L333)

```diff
-         children: [Me.c && (0, Ae.jsx)(Re.d, {
-           level: (0, Me.h)(null !== (Qe = je.achXp) && void 0 !== Qe ? Qe : 0),
+         children: [Rt.c && (0, Ot.jsx)(bt.b, {
+           level: (0, Rt.g)(null !== (pt = ht.achXp) && void 0 !== pt ? pt : 0),
```

#### 33. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L340)

```diff
-           children: [(0, Ae.jsx)(Pe.d, {
+           children: [(0, Ot.jsx)(it.b, {
```

#### 34. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L350)

```diff
-           children: (we ? ve : ve.slice(0, he)).map((ee => (0, Ae.jsxs)("div", {
+           children: (rt ? Qt : Qt.slice(0, Bt)).map((tt => (0, Ot.jsxs)("div", {
```

#### 35. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L354)

```diff
-               children: (0, me.v)(Ke, ee.achScope)
+               children: (0, qt.t)(mt, tt.achScope)
```

#### 36. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L378)

```diff
-             return (0, Ae.jsx)(Pe.h, {
+             return (0, Ot.jsx)(it.e, {
```

#### 37. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L383)

```diff
-             }, null !== (je = ee.achKey) && void 0 !== je ? je : `secret${Qe}`)
+             }, null !== (ht = tt.achKey) && void 0 !== ht ? ht : `secret${pt}`)
```

#### 38. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L396)

```diff
-   39916: (ee, Qe, je) => {
+   40252: (tt, pt, ht) => {
```

#### 39. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L398-L401` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L398-L401) · [Before (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L398-L401)

```diff
-       d: () => ie,
-       f: () => Ye,
-       g: () => Ke,
-       h: () => re,
+       b: () => Tt,
+       c: () => Gt,
+       e: () => mt,
+       i: () => et,
```

#### 40. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L403)

```diff
-       l: () => ne
+       n: () => Ut
```

#### 41. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L405-L407` → after: `L405-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L405-L407) · [Before (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L405-L407)

```diff
-     var le = je(39888),
-       Me = je(4058),
-       ae = je(4056);
+     var Lt = ht(40227),
+       Rt = ht(4137),
+       At = ht(4129);
```

#### 42. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L415-L419` → after: `L415-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L415-L419) · [Before (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L415-L419)

```diff
-       return Qe || (null !== (je = ee.achXp) && void 0 !== je ? je : 0) > 0 || Re(ee)
-     }
- 
-     function Ye(ee) {
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.d;
+       return pt || (null !== (ht = tt.achXp) && void 0 !== ht ? ht : 0) > 0 || bt(tt)
+     }
+ 
+     function Gt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.g;
```

#### 43. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L425)

```diff
-         ee && (Qe.isClaimableIn(le, []) ? (je.push(le), ne += (0, Me._)(ee)) : Re.push((0, ae.j)(le).scope))
+         tt && (pt.isClaimableIn(Lt, []) ? (ht.push(Lt), Ut += (0, Rt.ab)(tt)) : bt.push((0, At.k)(Lt).scope))
```

#### 44. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L438)

```diff
-       return ee.achSets.filter((ee => ee.achScope !== Me.cb && ee.achUnlocked > 0)).sort(((ee, Qe) => Qe.achUnlocked - ee.achUnlocked || Qe.achUnlocked / Qe.achTotal - ee.achUnlocked / ee.achTotal))
+       return tt.achSets.filter((tt => tt.achScope !== Rt.db && tt.achUnlocked > 0)).sort(((tt, pt) => pt.achUnlocked - tt.achUnlocked || pt.achUnlocked / pt.achTotal - tt.achUnlocked / tt.achTotal))
```

#### 45. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L443)

```diff
-       return ee > oe + 1 ? oe : ee
+       return tt > kt + 1 ? kt : tt
```

#### 46. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L450) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L450)

```diff
-   11222: (ee, Qe, je) => {
+   11528: (tt, pt, ht) => {
```

#### 47. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L452-L453` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L452-L453) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L452-L453)

```diff
-       c: () => ne,
-       e: () => Ye
+       e: () => Ut,
+       g: () => Gt
```

#### 48. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L455-L457` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L455-L457) · [Before (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L455-L457)

```diff
-     var le = je(20),
-       Me = je(1624),
-       ae = je(117);
+     var Lt = ht(22),
+       Rt = ht(1613),
+       At = ht(97);
```

#### 49. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L517)

```diff
-           Me = null !== Qe && void 0 !== Qe ? Qe : le.pattern;
+           Rt = null !== pt && void 0 !== pt ? pt : Lt.pattern;
```

#### 50. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L520) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L520)

```diff
-         ae - this.lastAnyAt < 40 && le.priority < this.playingPriority || ae - (null !== (je = this.lastAt.get(ee)) && void 0 !== je ? je : -1 / 0) < le.minGapMs || ae < this.playingUntil && le.priority < this.playingPriority || (this.lastAt.set(ee, ae), this.lastAnyAt = ae, this … [truncated]
+         At - this.lastAnyAt < 40 && Lt.priority < this.playingPriority || At - (null !== (ht = this.lastAt.get(tt)) && void 0 !== ht ? ht : -1 / 0) < Lt.minGapMs || At < this.playingUntil && Lt.priority < this.playingPriority || (this.lastAt.set(tt, At), this.lastAnyAt = At, this … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L527)

```diff
-       enabled: () => ne() && le.d.get("isTouchScreen") && le.d.get("clientEscMenuOptions").vibration && !(0, Me.h)()
+       enabled: () => Ut() && Lt.b.get("isTouchScreen") && Lt.b.get("clientEscMenuOptions").vibration && !(0, Rt.e)()
```

#### 52. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L530)

```diff
-   37218: (ee, Qe, je) => {
+   37529: (tt, pt, ht) => {
```

#### 53. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/193.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/193.js#L532)

```diff
-       c: () => le
+       d: () => Lt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (110 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L4)

```diff
-   43091: (ee, Qe, je) => {
+   43409: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L6-L7)

```diff
-       d: () => ae,
-       e: () => Re
+       b: () => At,
+       c: () => bt
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L9)

```diff
-     var le = je(28);
+     var Lt = ht(26);
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L17)

```diff
-       Me !== ee && (Me = ee, le.i.iK("replayViewer|videoExportChanged"))
+       Rt !== tt && (Rt = tt, Lt.m.bm("replayViewer|videoExportChanged"))
```

#### 5. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L20)

```diff
-   39947: (ee, Qe, je) => {
+   40282: (tt, pt, ht) => {
```

#### 6. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L22-L26` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L22-L26) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L22-L26)

```diff
-       e: () => oe,
-       f: () => ne,
-       i: () => re,
-       j: () => Ye,
-       k: () => pe
+       d: () => kt,
+       g: () => Ut,
+       k: () => et,
+       l: () => Gt,
+       n: () => ot
```

#### 7. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L28-L30` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L28-L30) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L28-L30)

```diff
-     var le = je(742),
-       Me = je(2132),
-       ae = je(6839);
+     var Lt = ht(732),
+       Rt = ht(2187),
+       At = ht(7145);
```

#### 8. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L60-L63)

```diff
-         fK: 1,
-         BX: 2,
-         vx: 3,
-         UN: 4
+         km: 1,
+         uE: 2,
+         bS: 3,
+         WK: 4
```

#### 9. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L118)

```diff
-         ee[Qe + 6] !== Ye.UN && (null === (je = this.rings) || void 0 === je || je.steps.push(ee, Qe))
+         tt[pt + 6] !== Gt.WK && (null === (ht = this.rings) || void 0 === ht || ht.steps.push(tt, pt))
```

#### 10. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L149)

```diff
-         return [`look records (${this.startedClient}): ${ie.join(",")}`, ...null !== (ee = null === je || void 0 === je ? void 0 : je.steps.lines()) && void 0 !== ee ? ee : [], `mousemove events: ${Ae.join(",")}`, ...null !== (Qe = null === je || void 0 === je ? void 0 : je.event … [truncated]
+         return [`look records (${this.startedClient}): ${Tt.join(",")}`, ...null !== (tt = null === ht || void 0 === ht ? void 0 : ht.steps.lines()) && void 0 !== tt ? tt : [], `mousemove events: ${Ot.join(",")}`, ...null !== (pt = null === ht || void 0 === ht ? void 0 : ht.event … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L158)

```diff
-             const ae = null !== (je = null === ee || void 0 === ee ? void 0 : ee.rows(le, Me)) && void 0 !== je ? je : [];
+             const At = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.rows(Lt, Rt)) && void 0 !== ht ? ht : [];
```

#### 12. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L167)

```diff
-           client: null !== (je = this.startedClient) && void 0 !== je ? je : "not started",
+           client: null !== (ht = this.startedClient) && void 0 !== ht ? ht : "not started",
```

#### 13. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L178)

```diff
-           mP: null !== document.pointerLockElement,
+           oi: null !== document.pointerLockElement,
```

#### 14. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L193)

```diff
-         (0, Me.c)(new Blob([Qe], {
+         (0, Rt.b)(new Blob([pt], {
```

#### 15. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L199)

```diff
-   39940: (ee, Qe, je) => {
+   40273: (tt, pt, ht) => {
```

#### 16. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L207-L210` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L207-L210) · [Before (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L207-L210)

```diff
-     var le = je(6839),
-       Me = je(4462),
-       ae = je(2311);
-     const Re = new Map(Object.entries(le.j).map((ee => {
+     var Lt = ht(7145),
+       Rt = ht(2792),
+       At = ht(2345);
+     const bt = new Map(Object.entries(Lt.k).map((tt => {
```

#### 17. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L216)

```diff
-       return (0, ae.E)(ee).toFixed(1)
+       return (0, At.u)(tt).toFixed(1)
```

#### 18. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L220)

```diff
-       return `camera set by ${Re.get(ee[Qe+1])}: heading ${`${ne(ee[Qe+2])} -> ${ne(ee[Qe+4])}`} deg, pitch ${`${ne(ee[Qe+3])} -> ${ne(ee[Qe+5])}`} deg, at ${ee[Qe].toFixed(1)} ms`
+       return `camera set by ${bt.get(tt[pt+1])}: heading ${`${Ut(tt[pt+2])} -> ${Ut(tt[pt+4])}`} deg, pitch ${`${Ut(tt[pt+3])} -> ${Ut(tt[pt+5])}`} deg, at ${tt[pt].toFixed(1)} ms`
```

#### 19. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L222)

```diff
-     var re = je(39947);
+     var et = ht(40282);
```

#### 20. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L234)

```diff
-         this.frames = 0, this.looked = 0, this.idle = 0, this.BX = 0, this.pastLimit = 0, this.lockSkips = 0, this.UN = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+         this.frames = 0, this.looked = 0, this.idle = 0, this.uE = 0, this.pastLimit = 0, this.lockSkips = 0, this.WK = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L237)

```diff
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.BX > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.uE > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 22. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L246)

```diff
-         return this.BX > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.uE > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 23. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L252)

```diff
-         this.topicOn = (0, Me.v)("look"), this.remote = (0, Me.z)(), this.tally = new Ae, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Qe) {
+         this.topicOn = (0, Rt.m)("look"), this.remote = (0, Rt.q)(), this.tally = new Ot, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(pt) {
```

#### 24. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L254)

```diff
-           if (re.k.step(Qe, je), !ee.topicOn) return;
+           if (et.n.step(pt, ht), !tt.topicOn) return;
```

#### 25. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L267) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L267)

```diff
-             case re.j.idle:
+             case et.l.idle:
```

#### 26. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L269-L272` → after: `L269-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L269-L272) · [Before (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L269-L272)

```diff
-             case re.j.UN:
-               return void Ne.UN++;
-             case re.j.vx:
-               return Ne.lockSkips++, void(0 === ae && 0 === Re || ee.outlier(`lock skip dropped raw (${Ke(ae)}, ${Ke(Re)}) at ${ie(le)} ms`))
+             case et.l.WK:
+               return void Kt.WK++;
+             case et.l.bS:
+               return Kt.lockSkips++, void(0 === At && 0 === bt || tt.outlier(`lock skip dropped raw (${mt(At)}, ${mt(bt)}) at ${Tt(Lt)} ms`))
```

#### 27. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L276-L277` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L276-L277) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L276-L277)

```diff
-             me = `raw (${Ke(ae)}, ${Ke(Re)}) over ${ie(Me)} ms, limit ${Ke(fe)}, filter v (${Ae.toFixed(3)}, ${we.toFixed(3)}) px/ms, at ${ie(le)} ms`;
-           oe === re.j.BX ? (Ne.BX++, ee.outlier(`spike put right: ${me} -> turned (${Ke(ne)}, ${Ke(Ye)})`)) : Pe ? (Ne.pastLimit++, ee.outlier(`kept past limit: ${me}`)) : Me > 50 && (Ne.longFrames++, ee.remote || ee.outlier(`long frame: ${me}, turned in full`))
+             qt = `raw (${mt(At)}, ${mt(bt)}) over ${Tt(Rt)} ms, limit ${mt(ft)}, filter v (${Ot.toFixed(3)}, ${rt.toFixed(3)}) px/ms, at ${Tt(Lt)} ms`;
+           kt === et.l.uE ? (Kt.uE++, tt.outlier(`spike put right: ${qt} -> turned (${mt(Ut)}, ${mt(Gt)})`)) : it ? (Kt.pastLimit++, tt.outlier(`kept past limit: ${qt}`)) : Rt > 50 && (Kt.longFrames++, tt.remote || tt.outlier(`long frame: ${qt}, turned in full`))
```

#### 28. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L283)

```diff
-           if (re.k.mouseMove(ee, je), !this.topicOn) return;
+           if (et.n.mouseMove(tt, ht), !this.topicOn) return;
```

#### 29. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L289)

```diff
-           le.events++, le.pointers.set(this.pointerType, (null !== (Qe = le.pointers.get(this.pointerType)) && void 0 !== Qe ? Qe : 0) + 1);
+           Lt.events++, Lt.pointers.set(this.pointerType, (null !== (pt = Lt.pointers.get(this.pointerType)) && void 0 !== pt ? pt : 0) + 1);
```

#### 30. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L291)

```diff
-           le.eventMax = Math.max(le.eventMax, Re), Re > 0 && ("touch" !== this.pointerType || this.pointerMoved) && le.pointerMoves++, Re >= 200 && (le.bigEvents++, this.eventOutlier(`big mousemove (${Me}, ${ae}) at ${ie(ee.timeStamp)} ms, lock ${je?"held":"free"}`))
+           Lt.eventMax = Math.max(Lt.eventMax, bt), bt > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Lt.pointerMoves++, bt >= 200 && (Lt.bigEvents++, this.eventOutlier(`big mousemove (${Rt}, ${At}) at ${Tt(tt.timeStamp)} ms, lock ${ht?"held":"free"}`))
```

#### 31. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L294)

```diff
-           ee ? re.k.lockGained() : re.k.change(re.e.lockLost), this.topicOn && (0, Me.p)("look", `pointer lock ${ee?`gained (${ee.tagName.toLowerCase()})`:"lost"} at ${ie(performance.now())} ms`)
+           tt ? et.n.lockGained() : et.n.change(et.d.lockLost), this.topicOn && (0, Rt.j)("look", `pointer lock ${tt?`gained (${tt.tagName.toLowerCase()})`:"lost"} at ${Tt(performance.now())} ms`)
```

#### 32. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L296)

```diff
-           re.k.change(re.e.lockError), this.topicOn && (0, Me.p)("look", `pointer lock request failed at ${ie(performance.now())} ms`)
+           et.n.change(et.d.lockError), this.topicOn && (0, Rt.j)("look", `pointer lock request failed at ${Tt(performance.now())} ms`)
```

#### 33. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L298)

```diff
-           re.k.change("hidden" === document.visibilityState ? re.e.hidden : re.e.visible), this.topicOn && (0, Me.p)("look", `page ${document.visibilityState} at ${ie(performance.now())} ms`)
+           et.n.change("hidden" === document.visibilityState ? et.d.hidden : et.d.visible), this.topicOn && (0, Rt.j)("look", `page ${document.visibilityState} at ${Tt(performance.now())} ms`)
```

#### 34. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L300)

```diff
-           re.k.change(re.e.focus)
+           et.n.change(et.d.focus)
```

#### 35. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L302)

```diff
-           re.k.change(re.e.blur)
+           et.n.change(et.d.blur)
```

#### 36. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L313-L314` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L313-L314) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L313-L314)

```diff
-             je = [`${ee.frames} frames (${ee.looked} looked, ${ee.idle} idle${"wasm"===re.k.client?`, ${ee.UN} carried`:""})`, `dt avg ${ie(Qe)} min ${ie(ee.dtMin)} max ${ie(ee.dtMax)}, ${ee.longFrames} long`, `${ee.events} mousemoves (max ${Ke(ee.eventMax)} px, ${ee.bigEvents} b … [truncated]
-           ee.dropped > 0 && je.push(`${ee.dropped} doubled spike copies dropped`), ee.cameraSets > 0 && je.push(`${ee.cameraSets} camera sets`), ee.cameraSetsLost > 0 && je.push(`${ee.cameraSetsLost} camera set records lost`), ee.lost > 0 && je.push(`${ee.lost} records lost`), ee … [truncated]
+             ht = [`${tt.frames} frames (${tt.looked} looked, ${tt.idle} idle${"wasm"===et.n.client?`, ${tt.WK} carried`:""})`, `dt avg ${Tt(pt)} min ${Tt(tt.dtMin)} max ${Tt(tt.dtMax)}, ${tt.longFrames} long`, `${tt.events} mousemoves (max ${mt(tt.eventMax)} px, ${tt.bigEvents} b … [truncated]
+           tt.dropped > 0 && ht.push(`${tt.dropped} doubled spike copies dropped`), tt.cameraSets > 0 && ht.push(`${tt.cameraSets} camera sets`), tt.cameraSetsLost > 0 && ht.push(`${tt.cameraSetsLost} camera set records lost`), tt.lost > 0 && ht.push(`${tt.lost} records lost`), tt … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L316` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L316) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L316)

```diff
-           ee.events > 0 && le.push(`moves by pointer: ${Array.from(ee.pointers,(ee=>{let[Qe,je]=ee;return`${Qe} ${je}`})).join(", ")}`), "wasm" === re.k.client && le.push(`menu ${ee.menuFrames}, frozen ${ee.frozenFrames}, lockless ${ee.locklessFrames} frames`, `moves dropped: unp … [truncated]
+           tt.events > 0 && Lt.push(`moves by pointer: ${Array.from(tt.pointers,(tt=>{let[pt,ht]=tt;return`${pt} ${ht}`})).join(", ")}`), "wasm" === et.n.client && Lt.push(`menu ${tt.menuFrames}, frozen ${tt.frozenFrames}, lockless ${tt.locklessFrames} frames`, `moves dropped: unp … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L320)

```diff
-         if (re.k.start(ee, null !== document.pointerLockElement), this.takes = Qe, this.topicOn) {
+         if (et.n.start(tt, null !== document.pointerLockElement), this.takes = pt, this.topicOn) {
```

#### 39. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L324)

```diff
-           (0, Me.p)("look", `start: ${ee} client, dpr ${window.devicePixelRatio}, screen ${Qe.width}x${Qe.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+           (0, Rt.j)("look", `start: ${tt} client, dpr ${window.devicePixelRatio}, screen ${pt.width}x${pt.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
```

#### 40. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L335) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L335)

```diff
-           this.topicOn && !this.remote && (0, Me.l)("look", (() => re.k.dumpText()))
+           this.topicOn && !this.remote && (0, Rt.g)("look", (() => et.n.dumpText()))
```

#### 41. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L340)

```diff
-         Qe.outliers >= 20 ? Qe.suppressed++ : (Qe.outliers++, (0, Me.p)("look", ee))
+         pt.outliers >= 20 ? pt.suppressed++ : (pt.outliers++, (0, Rt.j)("look", tt))
```

#### 42. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L344)

```diff
-         Qe.eventLines >= 10 ? Qe.suppressed++ : (Qe.eventLines++, (0, Me.p)("look", ee))
+         pt.eventLines >= 10 ? pt.suppressed++ : (pt.eventLines++, (0, Rt.j)("look", tt))
```

#### 43. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L350-L351` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L350-L351) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L350-L351)

```diff
-           this.counted(re.e.stepsLost, ee[0]), this.counted(re.e.droppedCopies, ee[1]);
-           for (let Qe = oe; Qe + re.f <= ee.length; Qe += re.f) this.record(ee, Qe)
+           this.counted(et.d.stepsLost, tt[0]), this.counted(et.d.droppedCopies, tt[1]);
+           for (let pt = kt; pt + et.g <= tt.length; pt += et.g) this.record(tt, pt)
```

#### 44. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L355-L356) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L355-L356)

```diff
-           this.counted(re.e.cameraSetsLost, Qe[0]);
-           for (let ee = le.c; ee + le.e <= Qe.length; ee += le.e) re.k.cameraSet(Qe, ee), this.topicOn && (this.tally.cameraSets++, this.outlier(Ye(Qe, ee)))
+           this.counted(et.d.cameraSetsLost, pt[0]);
+           for (let tt = Lt.c; tt + Lt.e <= pt.length; tt += Lt.e) et.n.cameraSet(pt, tt), this.topicOn && (this.tally.cameraSets++, this.outlier(Gt(pt, tt)))
```

#### 45. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L360)

```diff
-         this.counted(re.e.droppedCopies, 1)
+         this.counted(et.d.droppedCopies, 1)
```

#### 46. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L364)

```diff
-         if (re.k.change(ee, Qe), !this.topicOn) return;
+         if (et.n.change(tt, pt), !this.topicOn) return;
```

#### 47. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L366)

```diff
-         ee === re.e.droppedCopies ? je.dropped += Qe : ee === re.e.stepsLost ? je.lost += Qe : je.cameraSetsLost += Qe
+         tt === et.d.droppedCopies ? ht.dropped += pt : tt === et.d.stepsLost ? ht.lost += pt : ht.cameraSetsLost += pt
```

#### 48. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L394-L395` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L394-L395) · [Before (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L394-L395)

```diff
-       } = await je.e(38).then((() => je(36845)));
-       await le, re.k.save({
+       } = await ht.e(38).then((() => ht(37132)));
+       await Lt, et.n.save({
```

#### 49. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L401) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L401)

```diff
-   43058: (ee, Qe, je) => {
+   43373: (tt, pt, ht) => {
```

#### 50. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L403)

```diff
-       d: () => ne
+       e: () => Ut
```

#### 51. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L405-L407` → after: `L405-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L405-L407) · [Before (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L405-L407)

```diff
-     var le = je(28),
-       Me = je(1521),
-       ae = je(3062);
+     var Lt = ht(26),
+       Rt = ht(1516),
+       At = ht(3120);
```

#### 52. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L415` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L415) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L415)

```diff
-         }, this.controller = new ae.c((Qe => ee.reconnect(Qe)), {
+         }, this.controller = new At.g((pt => tt.reconnect(pt)), {
```

#### 53. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L458)

```diff
-         je && !this.frozen ? (0, Me.p)(Re, {
+         ht && !this.frozen ? (0, Rt.x)(bt, {
```

#### 54. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L460)

```diff
-         }) : !je && this.frozen && (0, Me.n)(Re), this.frozen = je, this.setListening("connected" !== ee), le.i.iK(ae.u, je ? "frozen" : ee)
+         }) : !ht && this.frozen && (0, Rt.u)(bt), this.frozen = ht, this.setListening("connected" !== tt), Lt.m.bm(At.v, ht ? "frozen" : tt)
```

#### 55. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L467)

```diff
-   43063: (ee, Qe, je) => {
+   43376: (tt, pt, ht) => {
```

#### 56. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L469)

```diff
-       e: () => Me
+       b: () => Rt
```

#### 57. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L471) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L471)

```diff
-     var le = je(41529);
+     var Lt = ht(41887);
```

#### 58. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L481)

```diff
-           !Me || je && this.wasVisible || (this.resumedAt = Qe), this.wasVisible = Me, Me && null !== (ee = le.e.serverSilenceExcused) && void 0 !== ee && ee.call(le.e) ? this.lastHeardAt = Qe : Me && Qe - this.lastHeardAt > 12e3 && Qe - this.resumedAt > 2e3 && this.onSilent()
+           !Rt || ht && this.wasVisible || (this.resumedAt = pt), this.wasVisible = Rt, Rt && null !== (tt = Lt.e.serverSilenceExcused) && void 0 !== tt && tt.call(Lt.e) ? this.lastHeardAt = pt : Rt && pt - this.lastHeardAt > 12e3 && pt - this.resumedAt > 2e3 && this.onSilent()
```

#### 59. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L492) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L492)

```diff
-   43078: (ee, Qe, je) => {
+   43385: (tt, pt, ht) => {
```

#### 60. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L494-L495) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L494-L495)

```diff
-       c: () => ie,
-       f: () => Ae
+       b: () => Tt,
+       e: () => Ot
```

#### 61. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L497-L503` → after: `L497-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L497-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L497-L503) · [Before (L497-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L497-L503)

```diff
-     var le = je(2086),
-       Me = je(862),
-       ae = je(2060),
-       Re = je(2215),
-       ne = je(1426),
-       Ye = je(799),
-       re = je(1336);
+     var Lt = ht(2132),
+       Rt = ht(864),
+       At = ht(2102),
+       bt = ht(2249),
+       Ut = ht(1429),
+       Gt = ht(781),
+       et = ht(1348);
```

#### 62. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L507)

```diff
-       } = await (0, re.postJsonWithMetricsCookiesAndJsonResponse)(`${ne.clientSideServerUrls.indexUrl}/index/app-attestation`, Qe, {
+       } = await (0, et.postJsonWithMetricsCookiesAndJsonResponse)(`${Ut.clientSideServerUrls.indexUrl}/index/app-attestation`, pt, {
```

#### 63. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L525)

```diff
-         } = await (0, Re.b)();
+         } = await (0, bt.c)();
```

#### 64. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L535)

```diff
-         return "object" === typeof ee && null !== ee && ee.code === Me.e.VpnIp.code
+         return "object" === typeof tt && null !== tt && tt.code === Rt.c.VpnIp.code
```

#### 65. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L549)

```diff
-   43072: (ee, Qe, je) => {
+   43379: (tt, pt, ht) => {
```

#### 66. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L551-L552` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L551-L552) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L551-L552)

```diff
-       d: () => ie,
-       g: () => oe
+       c: () => Tt,
+       f: () => kt
```

#### 67. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L554-L557` → after: `L554-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L554-L557) · [Before (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L554-L557)

```diff
-     var le = je(862),
-       Me = je(2235),
-       ae = je(1441),
-       Re = je(11305);
+     var Lt = ht(864),
+       Rt = ht(2270),
+       At = ht(1434),
+       bt = ht(11613);
```

#### 68. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L566-L567` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L566-L567) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L566-L567)

```diff
-       } = ee, Me = le.e.duplicateLobbyNameError;
-       return (Qe === Me.code || Qe === Ye) && (je === Me.text || je === Me.text + le.o)
+       } = tt, Rt = Lt.c.duplicateLobbyNameError;
+       return (pt === Rt.code || pt === Gt) && (ht === Rt.text || ht === Rt.text + Lt.j)
```

#### 69. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L570)

```diff
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.e;
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt.d;
```

#### 70. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L573)

```diff
-         (0, ae.w)(Qe);
+         (0, At.s)(pt);
```

#### 71. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L582)

```diff
-     const Ke = new Set([le.e.duplicateLobbyNameError.code, le.e.lobbyCantBeCreated.code, le.e.roomDisposedEarlyError.code, le.e.roomDisposedLateError.code, le.e.serverRoomLimitReached.code]);
+     const mt = new Set([Lt.c.duplicateLobbyNameError.code, Lt.c.lobbyCantBeCreated.code, Lt.c.roomDisposedEarlyError.code, Lt.c.roomDisposedLateError.code, Lt.c.serverRoomLimitReached.code]);
```

#### 72. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L586) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L586)

```diff
-       const Qe = (0, Re.h)(ee);
+       const pt = (0, bt.f)(tt);
```

#### 73. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L590)

```diff
-   11301: (ee, Qe, je) => {
+   11607: (tt, pt, ht) => {
```

#### 74. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L592)

```diff
-       b: () => re,
+       c: () => et,
```

#### 75. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L595)

```diff
-     var le = je(450);
+     var Lt = ht(432);
```

#### 76. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L606)

```diff
-         if (null === (0, le.Xe)(ee)) return !1;
+         if (null === (0, Lt.$e)(tt)) return !1;
```

#### 77. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L611)

```diff
-       }(Qe) ? Qe : ee
+       }(pt) ? pt : tt
```

#### 78. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L613-L614` → after: `L613-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L613-L614) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L613-L614)

```diff
-     var ae = je(1412),
-       Re = je(1474);
+     var At = ht(1418),
+       bt = ht(1460);
```

#### 79. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L617)

```diff
-       return (0, ae.z)(Re.h.get().getCurrentLanguageCode(), ee.translationKey, ee.params)
+       return (0, At.w)(bt.f.get().getCurrentLanguageCode(), tt.translationKey, tt.params)
```

#### 80. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L622)

```diff
-       return "string" === typeof Qe ? Qe : ne(Qe)
+       return "string" === typeof pt ? pt : Ut(pt)
```

#### 81. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L627)

```diff
-       return "string" === typeof Qe ? Qe : ne({
+       return "string" === typeof pt ? pt : Ut({
```

#### 82. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L635)

```diff
-   40175: (ee, Qe, je) => {
+   40510: (tt, pt, ht) => {
```

#### 83. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L638-L640` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L638-L640) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L638-L640)

```diff
-       c: () => oe,
-       g: () => Ae,
-       h: () => Ke
+       f: () => kt,
+       j: () => Ot,
+       m: () => mt
```

#### 84. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L642)

```diff
-     var le = je(450),
+     var Lt = ht(432),
```

#### 85. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L644-L645` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L644-L645) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L644-L645)

```diff
-       ae = je(1045),
-       Re = je(42);
+       At = ht(1040),
+       bt = ht(39);
```

#### 86. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L655-L656` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L655-L656) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L655-L656)

```diff
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k;
-       (0, ae.i)(ee, ne)
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
+       (0, At.l)(tt, Ut)
```

#### 87. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L660)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).setItem(re, !0)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).setItem(et, !0)
```

#### 88. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L664-L665` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L664-L665) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L664-L665)

```diff
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k;
-       return (0, ae.b)(ee, ne)
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
+       return (0, At.e)(tt, Ut)
```

#### 89. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L669-L670` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L669-L670) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L669-L670)

```diff
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re.k;
-       const je = (0, ae.b)(Qe, ne),
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.h;
+       const ht = (0, At.e)(pt, Ut),
```

#### 90. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L676` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L676) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L676)

```diff
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).getItem(re)
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).getItem(et)
```

#### 91. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L679-L683` → after: `L679-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L679-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L679-L683) · [Before (L679-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L679-L683)

```diff
-       return ie = null !== je && null !== oe && (0, ae.e)(Qe, ne) && function(ee, Qe, je) {
-           const Me = (0, le.dc)(ee),
-             ae = (0, le.dc)(Qe),
-             Re = (0, le.Zb)(ee),
-             ne = (0, le.Zb)(Qe);
+       return Tt = null !== ht && null !== kt && (0, At.h)(pt, Ut) && function(tt, pt, ht) {
+           const Rt = (0, Lt.gc)(tt),
+             At = (0, Lt.gc)(pt),
+             bt = (0, Lt._b)(tt),
+             Ut = (0, Lt._b)(pt);
```

#### 92. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L685) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L685)

```diff
-         }(oe, ee, Ke) ? je : (0, Me.g)(), (0, ae.k)(Qe, ne, ie), Qe.setItem(Ye, ee),
+         }(kt, tt, mt) ? ht : (0, Rt.c)(), (0, At.p)(pt, Ut, Tt), pt.setItem(Gt, tt),
```

#### 93. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L687)

```diff
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).removeItem(re)
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).removeItem(et)
```

#### 94. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L691)

```diff
-   40171: (ee, Qe, je) => {
+   40506: (tt, pt, ht) => {
```

#### 95. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L693-L694` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L693-L694) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L693-L694)

```diff
-       e: () => he,
-       i: () => Ge
+       c: () => Bt,
+       e: () => Dt
```

#### 96. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L696-L715` → after: `L696-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L696-L715) · [Before (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L696-L715)

```diff
-     var le = je(746),
-       Me = je(151),
-       ae = je(999),
-       Re = je(742),
-       ne = je(3574),
-       Ye = je(450),
-       re = je(753),
-       oe = je(1019),
-       Ke = je(1065),
-       ie = je(6142),
-       Ae = je(117),
-       we = je(799),
-       fe = je(2119),
-       Ne = je(782),
-       Pe = je(40175),
-       me = je(42),
- ... (4 more removed lines; see GitHub link above)
+     var Lt = ht(741),
+       Rt = ht(131),
+       At = ht(991),
+       bt = ht(732),
+       Ut = ht(3636),
+       Gt = ht(432),
+       et = ht(743),
+       kt = ht(1026),
+       mt = ht(1056),
+       Tt = ht(6429),
+       Ot = ht(97),
+       rt = ht(781),
+       ft = ht(2169),
+       Kt = ht(764),
+       it = ht(40510),
+       qt = ht(39),
+ ... (4 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L719) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L719)

```diff
-       return [...null !== (ee = navigator.languages) && void 0 !== ee ? ee : [null !== (Qe = navigator.language) && void 0 !== Qe ? Qe : "none"], "en-Gb"]
+       return [...null !== (tt = navigator.languages) && void 0 !== tt ? tt : [null !== (pt = navigator.language) && void 0 !== pt ? pt : "none"], "EN-gb"]
```

#### 98. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L723-L724` → after: `L723-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L723-L724) · [Before (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L723-L724)

```diff
-       const ge = (0, le.j)(Qe) ? (0, le.p)(Qe) : null,
-         te = ee.isLoggedIn() && void 0 !== (0, Me.c)(ae.n, we.siteUsed) ? (0, ce.e)() : null,
+       const Ct = (0, Lt.j)(pt) ? (0, Lt.o)(pt) : null,
+         jt = tt.isLoggedIn() && void 0 !== (0, Rt.b)(At.l, rt.siteUsed) ? (0, It.f)() : null,
```

#### 99. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L733-L734` → after: `L733-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L733-L734) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L733-L734)

```diff
-             joinDiscord: !!me.i.getItem("DiscordPressed"),
-             newGo: ie.b,
+             joinDiscord: !!qt.g.getItem("DiscordPressed"),
+             newGo: Tt.e,
```

#### 100. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L745)

```diff
-             deviceType: (0, Ne.c)()
+             deviceType: (0, Kt.d)()
```

#### 101. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L753) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L753)

```diff
-           playSessionId: (0, Pe.g)(Qe),
+           playSessionId: (0, it.j)(pt),
```

#### 102. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L755-L759` → after: `L755-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L755-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L755-L759) · [Before (L755-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L755-L759)

```diff
-           clientReason: oe.l.reason,
-           budgetBasis: (0, ve.d)(),
-           utcOffsetMinutes: (0, ne.l)(),
-           ...null !== Ke.l && {
-             diagClaim: Ke.l.claimId
+           clientReason: kt.p.reason,
+           budgetBasis: (0, Qt.j)(),
+           utcOffsetMinutes: (0, Ut.e)(),
+           ...null !== mt.j && {
+             diagClaim: mt.j.claimId
```

#### 103. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L768-L769` → after: `L768-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L768-L769) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L768-L769)

```diff
-       return null !== ge && (0, Ye.Mc)(ge) ? (ze.lobbyName = (0, le.h)(ge, (0, le.n)(Qe), je), {
-         roomName: `classic_${re.h}`,
+       return null !== Ct && (0, Gt.Rc)(Ct) ? (Xt.lobbyName = (0, Lt.f)(Ct, (0, Lt.m)(pt), ht), {
+         roomName: `classic_${et.f}`,
```

#### 104. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L777)

```diff
-   43089: (ee, Qe, je) => {
+   43400: (tt, pt, ht) => {
```

#### 105. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L779-L780` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L779-L780) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L779-L780)

```diff
-       b: () => Ae,
-       c: () => ie
+       e: () => Ot,
+       f: () => Tt
```

#### 106. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L786-L787` → after: `L786-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L786-L787) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L786-L787)

```diff
-       ne = new RegExp(`^${ae}$`);
-     new RegExp(`^${le}(${[...Me,"other"].join("|")}):(?:n|k(${ae})|b(0|[1-9][0-9]?)):([01])([01])$`);
+       Ut = new RegExp(`^${At}$`);
+     new RegExp(`^${Lt}(${[...Rt,"other"].join("|")}):(?:n|k(${At})|b(0|[1-9][0-9]?)):([01])([01])$`);
```

#### 107. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L790` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L790) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L790)

```diff
-       const re = "string" === typeof ee && Me.includes(ee) ? ee : "other";
+       const et = "string" === typeof tt && Rt.includes(tt) ? tt : "other";
```

#### 108. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L792` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L792) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L792)

```diff
-       return "string" === typeof Qe ? oe = ne.test(Qe) ? `k${Qe}` : "n" : "number" === typeof je && Number.isInteger(je) && je >= 0 && je <= Re && (oe = `b${je}`), `${le}${re}:${oe}:${ae?1:0}${Ye?1:0}`
+       return "string" === typeof pt ? kt = Ut.test(pt) ? `k${pt}` : "n" : "number" === typeof ht && Number.isInteger(ht) && ht >= 0 && ht <= bt && (kt = `b${ht}`), `${Lt}${et}:${kt}:${At?1:0}${Gt?1:0}`
```

#### 109. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L794-L795` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L794-L795) · [Before (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L794-L795)

```diff
-     var re = je(2043),
-       oe = je(2121);
+     var et = ht(2071),
+       kt = ht(2178);
```

#### 110. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/194.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/194.js#L799)

```diff
-       const Qe = ee instanceof Element && ee !== document.body && ee !== document.documentElement && !(0, re.p)(ee) && !ee.closest("#root");
+       const pt = tt instanceof Element && tt !== document.body && tt !== document.documentElement && !(0, et.l)(tt) && !tt.closest("#root");
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (702 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L4)

```diff
-   43116: (ee, Qe, je) => {
+   43441: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L9)

```diff
-       d: () => le
+       c: () => Lt
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L12)

```diff
-   43047: (ee, Qe, je) => {
+   43366: (tt, pt, ht) => {
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L16-L17) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L16-L17)

```diff
-     var le = je(28),
-       Me = je(2407);
+     var Lt = ht(26),
+       Rt = ht(2419);
```

#### 5. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L24-L25)

```diff
-       const le = Me.e.get("_tasks");
-       null !== le && void 0 !== le && le[Qe] && Me.e.apply({
+       const Lt = Rt.d.get("_tasks");
+       null !== Lt && void 0 !== Lt && Lt[pt] && Rt.d.apply({
```

#### 6. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L35)

```diff
-     le.i.subscribe("clientTaskProgress", (ee => {
+     Lt.m.subscribe("clientTaskProgress", (tt => {
```

#### 7. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L39)

```diff
-   42988: (ee, Qe, je) => {
+   43307: (tt, pt, ht) => {
```

#### 8. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L42-L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L43) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L42-L43)

```diff
-       i: () => jj,
-       l: () => lj
+       i: () => Ah
```

#### 9. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L45-L53` → after: `L45-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L45-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L45-L53) · [Before (L45-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L45-L53)

```diff
-     var le = je(2960),
-       Me = je(713),
-       ae = je(862),
-       Re = je(742),
-       ne = je(42),
-       Ye = je(2981),
-       re = je(3077),
-       oe = je(3054),
-       Ke = je(430);
+     var Lt = ht(3006),
+       Rt = ht(707),
+       At = ht(864),
+       bt = ht(732),
+       Ut = ht(39),
+       Gt = ht(3028),
+       et = ht(3132),
+       kt = ht(3103),
+       mt = ht(417);
```

#### 10. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L58)

```diff
-           BAe: !0
+           ZOt: !0
```

#### 11. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L60-L61` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L60-L61) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L60-L61)

```diff
-         this.callbacks = Qe, this.options = je, this.Vae = void 0, this.sessionId = void 0, this.jF = [], this.zAe = !1, this.sw = !1, this.LAe = void 0, this.xG = 0, this.LO = 0, this.TAe = (ee, Qe) => {
-           if (this.sw) return;
+         this.callbacks = pt, this.options = ht, this.hbt = void 0, this.sessionId = void 0, this.mD = [], this.yOt = !1, this.Wr = !1, this.NOt = void 0, this.bD = 0, this.OE = 0, this.wOt = (tt, pt) => {
+           if (this.Wr) return;
```

#### 12. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L63)

```diff
-           this.zAe ? this.UAe(je, Qe) : this.jF.push({
+           this.yOt ? this.xOt(ht, pt) : this.mD.push({
```

#### 13. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L68-L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L68-L69)

```diff
-           this.sw || (this.sw = !0, ie.delete(this), this.jF.length = 0, this.LAe())
-         }, this.Vae = ee, this.sessionId = ee.sessionId, ie.set(this, []), this.LAe = this.qAe()
+           this.Wr || (this.Wr = !0, Tt.delete(this), this.mD.length = 0, this.NOt())
+         }, this.hbt = tt, this.sessionId = tt.sessionId, Tt.set(this, []), this.NOt = this.HOt()
```

#### 14. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L71-L72` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L71-L72) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L71-L72)

```diff
-       JAe(ee) {
-         this.LAe(), this.Vae = ee, this.sessionId = ee.sessionId, this.xG = 0, this.LO = 0, this.LAe = this.qAe()
+       VOt(tt) {
+         this.NOt(), this.hbt = tt, this.sessionId = tt.sessionId, this.bD = 0, this.OE = 0, this.NOt = this.HOt()
```

#### 15. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L75)

```diff
-         return this.LO
+         return this.OE
```

#### 16. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L77-L79` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L77-L79) · [Before (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L77-L79)

```diff
-       qAe() {
-         const ee = this.Vae.uN("*", this.TAe);
-         return this.options.BAe && this.Vae.rG(this.dispose), ee
+       HOt() {
+         const tt = this.hbt.SK("*", this.wOt);
+         return this.options.ZOt && this.hbt.pB(this.dispose), tt
```

#### 17. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L81)

```diff
-       UAe(ee, Qe) {
+       xOt(tt, pt) {
```

#### 18. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L83)

```diff
-           (0, re.sc)(ee) && (Qe = (0, re.b)(ee, oe.AK.from(Qe)));
+           (0, et.cc)(tt) && (pt = (0, et.d)(tt, kt.Um.from(pt)));
```

#### 19. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L86-L87` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L86-L87) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L86-L87)

```diff
-             if (this.callbacks.WAe) return void this.callbacks.WAe(ee, Qe);
-             throw new Error(`No onMessage handler registered for message id ${ee}`)
+             if (this.callbacks.cOt) return void this.callbacks.cOt(tt, pt);
+             throw new Error(`No onMessage handler registered for message id ${tt}`)
```

#### 20. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L91)

```diff
-           this.callbacks.CAe(`Error in onMessage ${ee} with payload ${JSON.stringify(Qe)}`, je)
+           this.callbacks.zOt(`Error in onMessage ${tt} with payload ${JSON.stringify(pt)}`, ht)
```

#### 21. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L93)

```diff
-           this.xG++
+           this.bD++
```

#### 22. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L96)

```diff
-       yAe() {
+       aOt() {
```

#### 23. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L101-L103` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L101-L103) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L101-L103)

```diff
-           of this.jF) {
-           if (this.sw) break;
-           this.UAe(ee, Qe)
+           of this.mD) {
+           if (this.Wr) break;
+           this.xOt(tt, pt)
```

#### 24. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L105)

```diff
-         this.jF.length = 0
+         this.mD.length = 0
```

#### 25. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L108)

```diff
-         return this.sw
+         return this.Wr
```

#### 26. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L110-L111)

```diff
-       IAe() {
-         if (this.zAe || this.sw) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
+       EOt() {
+         if (this.yOt || this.Wr) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
```

#### 27. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L113-L115` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L113-L115) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L113-L115)

```diff
-           uN: (ee, Qe) => {
-             if (this.zAe || this.sw) throw new Error("Trying to call onMessage after registration finished");
-             this.uN(ee, Qe)
+           SK: (tt, pt) => {
+             if (this.yOt || this.Wr) throw new Error("Trying to call onMessage after registration finished");
+             this.SK(tt, pt)
```

#### 28. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L118-L119` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L118-L119) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L118-L119)

```diff
-             if (this.sw) throw new Error("Cannot finish message registration after disposal");
-             this.zAe = !0, this.yAe()
+             if (this.Wr) throw new Error("Cannot finish message registration after disposal");
+             this.yOt = !0, this.aOt()
```

#### 29. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L125)

```diff
-         null === (je = (le = this.callbacks).HAe) || void 0 === je || je.call(le);
+         null === (ht = (Lt = this.callbacks).SOt) || void 0 === ht || ht.call(Lt);
```

#### 30. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L131)

```diff
-         this.sAe(), (0, Ke.B)(Qe) ? this.Vae.uF(ee, Qe) : this.Vae.send(ee, Qe)
+         this.JOt(), (0, mt.B)(pt) ? this.hbt.zD(tt, pt) : this.hbt.send(tt, pt)
```

#### 31. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L133)

```diff
-       sAe() {
+       JOt() {
```

#### 32. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L135)

```diff
-         (this.LO++, 5 === we++) && (!1 !== (null === (ee = (Qe = this.callbacks).HAe) || void 0 === ee ? void 0 : ee.call(Qe)) && (we = 0))
+         (this.OE++, 5 === rt++) && (!1 !== (null === (tt = (pt = this.callbacks).SOt) || void 0 === tt ? void 0 : tt.call(pt)) && (rt = 0))
```

#### 33. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L138)

```diff
-         this.dispose(), this.Vae.ZN()
+         this.dispose(), this.hbt.JK()
```

#### 34. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L141)

```diff
-         this.dispose(), this.Vae.leave()
+         this.dispose(), this.hbt.leave()
```

#### 35. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L145)

```diff
-     var fe = je(2984);
+     var ft = ht(3036);
```

#### 36. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L149-L150` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L149-L150) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L149-L150)

```diff
-           HAe: () => ((0, ne.p)(!0) && (0, le.hG)(), !ne.l),
-           CAe: (ee, Qe) => {
+           SOt: () => ((0, Ut.k)(!0) && (0, Lt.PB)(), !Ut.j),
+           zOt: (tt, pt) => {
```

#### 37. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L152)

```diff
-             null === (je = (0, Ye.i)()) || void 0 === je || je.xf(ee, Qe)
+             null === (ht = (0, Gt.d)()) || void 0 === ht || ht.yf(tt, pt)
```

#### 38. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L155)

```diff
-           BAe: !1
+           ZOt: !1
```

#### 39. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L159)

```diff
-         return !!(0, fe.n)((0, fe.d)(), this.Vae, ee, Qe) && (this.sAe(), !0)
+         return !!(0, ft.l)((0, ft.d)(), this.hbt, tt, pt) && (this.JOt(), !0)
```

#### 40. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L161-L162` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L161-L162) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L161-L162)

```diff
-       JAe(ee) {
-         this.bAe(), super.JAe(ee), (0, fe.g)(ee)
+       VOt(tt) {
+         this.trt(), super.VOt(tt), (0, ft.g)(tt)
```

#### 41. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L165)

```diff
-         super.ZN(), this.bAe()
+         super.JK(), this.trt()
```

#### 42. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L167-L168` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L167-L168) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L167-L168)

```diff
-       bAe() {
-         this.Vae.Rp.vK.Qk = void 0
+       trt() {
+         this.hbt.xI.im.lV = void 0
```

#### 43. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L171-L179` → after: `L171-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L171-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L171-L179) · [Before (L171-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L171-L179)

```diff
-     var Pe = je(28),
-       me = je(2407),
-       pe = je(2119),
-       ce = je(40171),
-       ve = je(42995),
-       Se = je(41902),
-       he = je(41679),
-       Ge = je(735),
-       Fe = je(42292);
+     var it = ht(26),
+       qt = ht(2419),
+       ot = ht(2169),
+       It = ht(40506),
+       Qt = ht(43312),
+       Yt = ht(42247),
+       Bt = ht(42006),
+       Dt = ht(723),
+       Mt = ht(42614);
```

#### 44. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L198-L199` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L198-L199) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L198-L199)

```diff
-       ee.client.gameRecorder.isCapturing() ? (0, Fe.lb)(le, (0, Fe.hb)(le), Me) : ee.xi.dK.gJ(le, {
-         o9: Me,
+       tt.client.gameRecorder.isCapturing() ? (0, Mt.Fb)(Lt, (0, Mt.Bb)(Lt), Rt) : tt.FT.Zm.HZ(Lt, {
+         Ttt: Rt,
```

#### 45. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L208-L211` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L208-L211) · [Before (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L208-L211)

```diff
-             for (let Qe = (0, Ge.T)(je[Re]); Qe <= (0, Ge.T)(je[Re + 3]); Qe++)
-               for (let le = (0, Ge.T)(je[Re + 1]); le <= (0, Ge.T)(je[Re + 4]); le++)
-                 for (let ne = (0, Ge.T)(je[Re + 2]); ne <= (0, Ge.T)(je[Re + 5]); ne++) {
-                   const je = `${Qe}|${le}|${ne}`;
+             for (let pt = (0, Dt.U)(ht[bt]); pt <= (0, Dt.U)(ht[bt + 3]); pt++)
+               for (let Lt = (0, Dt.U)(ht[bt + 1]); Lt <= (0, Dt.U)(ht[bt + 4]); Lt++)
+                 for (let Ut = (0, Dt.U)(ht[bt + 2]); Ut <= (0, Dt.U)(ht[bt + 5]); Ut++) {
+                   const ht = `${pt}|${Lt}|${Ut}`;
```

#### 46. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L216)

```diff
-       }), ee.xi.xle()
+       }), tt.FT.pRt()
```

#### 47. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L220)

```diff
-       ee.Cae = new Set, ee.Hae = new Set, ee.yae = new Set, ee.sae = new Set, ee.Iae = [], ee.dae = [], ee.q_ = new Set, ee.sQ = [], ee.y_ = []
+       tt.wAt = new Set, tt.cAt = new Set, tt.HAt = new Set, tt.zAt = new Set, tt.VAt = [], tt.EAt = [], tt.htt = new Set, tt.Lh = [], tt.Rtt = []
```

#### 48. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L224)

```diff
-         this.xi = ee
+         this.FT = tt
```

#### 49. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L227-L247` → after: `L227-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L227-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L227-L247) · [Before (L227-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L227-L247)

```diff
-         const Qe = this.xi,
-           je = (0, Ye.e)();
-         ee.uN(re.Q, (ee => {
-           Qe.dK.Cae.add(ee), Qe.dK.Hae.delete(ee)
-         })), ee.uN(re.Z, (ee => {
-           Qe.dK.Hae.add(ee), Qe.dK.Cae.delete(ee)
-         })), ee.uN(re.oe, (ee => {
-           Qe.dK.Hae.delete(ee), Qe.dK.Cae.delete(ee)
-         })), ee.uN(re.W, (ee => {
-           Qe.dK.yae.add(ee), Qe.dK.sae.delete(ee)
-         })), ee.uN(re.db, (ee => {
-           Qe.dK.sae.add(ee), Qe.dK.yae.delete(ee)
-         })), ee.uN(re.ue, (ee => {
-           Qe.dK.sae.delete(ee), Qe.dK.yae.delete(ee)
-         })), ee.uN(re.S, (ee => {
-           (0, Ke.ib)(ee, Qe.dK.dae), (0, Ke.ib)(ee, Qe.dK.Iae), Qe.dK.Iae.push(ee)
- ... (5 more removed lines; see GitHub link above)
+         const pt = this.FT,
+           ht = (0, Gt.b)();
+         tt.SK(et.T, (tt => {
+           pt.Zm.wAt.add(tt), pt.Zm.cAt.delete(tt)
+         })), tt.SK(et.W, (tt => {
+           pt.Zm.cAt.add(tt), pt.Zm.wAt.delete(tt)
+         })), tt.SK(et.Od, (tt => {
+           pt.Zm.cAt.delete(tt), pt.Zm.wAt.delete(tt)
+         })), tt.SK(et.V, (tt => {
+           pt.Zm.HAt.add(tt), pt.Zm.zAt.delete(tt)
+         })), tt.SK(et.ab, (tt => {
+           pt.Zm.zAt.add(tt), pt.Zm.HAt.delete(tt)
+         })), tt.SK(et.Ud, (tt => {
+           pt.Zm.zAt.delete(tt), pt.Zm.HAt.delete(tt)
+         })), tt.SK(et.U, (tt => {
+           (0, mt.Z)(tt, pt.Zm.EAt), (0, mt.Z)(tt, pt.Zm.VAt), pt.Zm.VAt.push(tt)
+ ... (5 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L249-L250` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L249-L250) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L249-L250)

```diff
-             OQ: je,
-             xQ: le
+             Fh: ht,
+             nh: Lt
```

#### 51. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L252-L253` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L252-L253) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L252-L253)

```diff
-           le ? Qe.dK.q_.delete(je) : Qe.dK.q_.add(je)
-         })), ee.uN(re.Pf, (ee => {
+           Lt ? pt.Zm.htt.delete(ht) : pt.Zm.htt.add(ht)
+         })), tt.SK(et.nf, (tt => {
```

#### 52. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L255-L256` → after: `L255-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L255-L256) · [Before (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L255-L256)

```diff
-             sQ: le,
-             bQ: Me
+             Lh: Lt,
+             Rh: Rt
```

#### 53. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L258)

```diff
-           je.updateWalkThroughRect(Qe.TE, le, Me)
+           ht.updateWalkThroughRect(pt.LJ, Lt, Rt)
```

#### 54. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L260-L261` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L260-L261) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L260-L261)

```diff
-           te(Qe.dK)
-         })), ee.uN(re.mc, (ee => {
+           jt(pt.Zm)
+         })), tt.SK(et.Zb, (tt => {
```

#### 55. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L263)

```diff
-         })), ee.uN(re.ib, (ee => {
+         })), tt.SK(et.cb, (tt => {
```

#### 56. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L267-L268)

```diff
-                   ma: je,
-                   pa: le
+                   AA: ht,
+                   bA: Lt
```

#### 57. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L279)

```diff
-                   ee.eP(je[0] - le, je[1] - Me, je[2] - ae, Re)
+                   tt.Li(ht[0] - Lt, ht[1] - Rt, ht[2] - At, bt)
```

#### 58. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L283-L285` → after: `L283-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L283-L285) · [Before (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L283-L285)

```diff
-                   ma: je,
-                   pa: le,
-                   ca: Me
+                   AA: ht,
+                   bA: Lt,
+                   UA: Rt
```

#### 59. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L289)

```diff
-           })), Pe.i.iK("changeBlockFail", ee), Pe.i.iK("blockChangeRefused"), je.client.triggerGameCallback("onChangeBlockFail", ee), Pe.i.iK("EditBoard", {
+           })), it.m.bm("changeBlockFail", tt), it.m.bm("blockChangeRefused"), ht.client.triggerGameCallback("onChangeBlockFail", tt), it.m.bm("EditBoard", {
```

#### 60. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L291)

```diff
-           }), Pe.i.iK("EditCodeBlock", {
+           }), it.m.bm("EditCodeBlock", {
```

#### 61. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L301)

```diff
-         ee.uN(re.Mb, Me), ee.uN(re.bc, Me), ee.uN(re.Ff, (ee => {
+         tt.SK(et.wb, Rt), tt.SK(et.Sb, Rt), tt.SK(et.if, (tt => {
```

#### 62. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L303-L304` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L303-L304) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L303-L304)

```diff
-             ee: Qe,
-             Qe: le
+             vA: pt,
+             ZA: Lt
```

#### 63. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L306-L308` → after: `L306-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L306-L308) · [Before (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L306-L308)

```diff
-           if (je.mee(Qe[0], Qe[1], Qe[2])) {
-             const ee = (0, Ye.e)().Dp(Qe[0], Qe[1], Qe[2]);
-             (0, Ye.e)().updateMailboxContents(Qe[0], Qe[1], Qe[2], ee, le)
+           if (ht.utt(pt[0], pt[1], pt[2])) {
+             const tt = (0, Gt.b)().FQ(pt[0], pt[1], pt[2]);
+             (0, Gt.b)().updateMailboxContents(pt[0], pt[1], pt[2], tt, Lt)
```

#### 64. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L310)

```diff
-         })), ee.uN(re.Me, (ee => {
+         })), tt.SK(et.re, (tt => {
```

#### 65. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L315)

```diff
-           je.blockDataOwner.setBlockData(Qe[0], Qe[1], Qe[2], le), je.blockAdded(Qe[0], Qe[1], Qe[2], je.Dp(Qe[0], Qe[1], Qe[2]))
+           ht.blockDataOwner.setBlockData(pt[0], pt[1], pt[2], Lt), ht.blockAdded(pt[0], pt[1], pt[2], ht.FQ(pt[0], pt[1], pt[2]))
```

#### 66. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L319-L324` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L319-L324) · [Before (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L319-L324)

```diff
-     var ze = je(40978),
-       Le = je(39995),
-       Te = je(11042),
-       Ue = je(41931),
-       qe = je(41802),
-       Je = je(41955);
+     var Xt = ht(41290),
+       st = ht(40324),
+       dt = ht(11334),
+       Wt = ht(42279),
+       ut = ht(42126),
+       Pt = ht(42294);
```

#### 67. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L327` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L327) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L327)

```diff
-         this.xi = ee, this.setUpQueuedEntity = Qe
+         this.FT = tt, this.setUpQueuedEntity = pt
```

#### 68. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L330-L332` → after: `L330-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L330-L332) · [Before (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L330-L332)

```diff
-         const Qe = this.xi,
-           je = (0, Ye.e)();
-         ee.uN(re.P, (ee => {
+         const pt = this.FT,
+           ht = (0, Gt.b)();
+         tt.SK(et.Q, (tt => {
```

#### 69. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L334-L335` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L334-L335) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L334-L335)

```diff
-             cQ: Qe,
-             vQ: je
+             Qh: pt,
+             Yh: ht
```

#### 70. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L337)

```diff
-           this.setUpQueuedEntity(Qe), Qe = (0, Le.c)(Qe), (0, Ye.e)().client.gameRecorder.recordBulletShot(Qe, je), Pe.i.iK(`bulletShot|${Qe}`, {
+           this.setUpQueuedEntity(pt), pt = (0, st.b)(pt), (0, Gt.b)().client.gameRecorder.recordBulletShot(pt, ht), it.m.bm(`bulletShot|${pt}`, {
```

#### 71. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L340)

```diff
-         })), ee.uN(re.oc, (ee => {
+         })), tt.SK(et.bc, (tt => {
```

#### 72. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L342-L343) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L342-L343)

```diff
-             nQ: Qe,
-             YQ: je
+             TA: pt,
+             OA: ht
```

#### 73. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L345-L346` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L345-L346) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L345-L346)

```diff
-           Pe.i.iK("damagedByOtherPlayer", {
-             nQ: Qe,
+           it.m.bm("damagedByOtherPlayer", {
+             TA: pt,
```

#### 74. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L349-L350` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L349-L350) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L349-L350)

```diff
-         })), ee.uN(re.Id, (ee => {
-           Pe.i.iK("playerKilled", ee, !0), (0, Le.k)(ee.killerEId) && !(0, Le.k)(ee.deadEId) && Pe.i.iK("sessionReplayPlayerKill", {
+         })), tt.SK(et.ld, (tt => {
+           it.m.bm("playerKilled", tt, !0), (0, st.i)(tt.killerEId) && !(0, st.i)(tt.deadEId) && it.m.bm("sessionReplayPlayerKill", {
```

#### 75. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L352-L355` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L352-L355) · [Before (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L352-L355)

```diff
-           }), (0, Ye.e)().client.gameRecorder.recordPlayerKilled(ee.deadEId, ee.killerEId, ee.withItem, ee.killstreak)
-         })), ee.uN(re.Tb, (ee => {
-           Pe.i.iK("customKillfeed", ee, !0), (0, Ye.e)().client.gameRecorder.recordCustomKillfeed(ee.killer, ee.victim, ee.withItem)
-         })), ee.uN(re.Wd, (ee => {
+           }), (0, Gt.b)().client.gameRecorder.recordPlayerKilled(tt.deadEId, tt.killerEId, tt.withItem, tt.killstreak)
+         })), tt.SK(et.Fb, (tt => {
+           it.m.bm("customKillfeed", tt, !0), (0, Gt.b)().client.gameRecorder.recordCustomKillfeed(tt.killer, tt.victim, tt.withItem)
+         })), tt.SK(et.vd, (tt => {
```

#### 76. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L357-L358` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L357-L358) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L357-L358)

```diff
-             lQ: je,
-             MQ: le
+             cL: ht,
+             zL: Lt
```

#### 77. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L361)

```diff
-           const Me = Qe.qL.wae(je);
+           const Rt = pt.fC.oAt(ht);
```

#### 78. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L363) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L363)

```diff
-         })), ee.uN(re.Ge, (ee => {
+         })), tt.SK(et.le, (tt => {
```

#### 79. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L365-L366` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L365-L366) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L365-L366)

```diff
-             dQ: je,
-             kQ: le
+             Bt: ht,
+             Dt: Lt
```

#### 80. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L368-L370` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L368-L370) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L368-L370)

```diff
-           const Me = le ? (0, Je.i)(Qe, le) : void 0;
-           Pe.i.iK("sendHitmarker", {
-             dQ: je,
+           const Rt = Lt ? (0, Pt.d)(pt, Lt) : void 0;
+           it.m.bm("sendHitmarker", {
+             Bt: ht,
```

#### 81. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L373) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L373)

```diff
-         })), ee.uN(re.Rc, (ee => {
+         })), tt.SK(et.yc, (tt => {
```

#### 82. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L375-L381` → after: `L375-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L375-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L375-L381) · [Before (L375-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L375-L381)

```diff
-             oa: le,
-             Ka: Me,
-             Aa: ae,
-             wa: Re,
-             fa: ne,
-             Na: Ye,
-             Pa: re
+             Th: Lt,
+             Oh: Rt,
+             fh: At,
+             Kh: bt,
+             ih: Ut,
+             qh: Gt,
+             Ih: et
```

#### 83. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L383-L385` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L383-L385) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L383-L385)

```diff
-           this.setUpQueuedEntity(le), le = (0, Le.c)(le);
-           const oe = Qe.qL.nae(le);
-           if (oe && (oe.lastHurtTime = performance.now()), (0, Ue.playRigHurt)(Qe, le, Ye), Pe.i.iK("lifeformHurt", {
+           this.setUpQueuedEntity(Lt), Lt = (0, st.b)(Lt);
+           const kt = pt.fC.mAt(Lt);
+           if (kt && (kt.lastHurtTime = performance.now()), (0, Wt.playRigHurt)(pt, Lt, Gt), it.m.bm("lifeformHurt", {
```

#### 84. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L387)

```diff
-               Pa: re
+               Ih: et
```

#### 85. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L389-L391` → after: `L389-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L389-L391) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L389-L391)

```diff
-             const ee = (0, Je.i)(Qe, Me.kQ);
-             Pe.i.iK("yourAttackHit", {
-               dQ: Re,
+             const tt = (0, Pt.d)(pt, Rt.Dt);
+             it.m.bm("yourAttackHit", {
+               Bt: bt,
```

#### 86. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L393)

```diff
-               hitSelf: le === Qe.TE
+               hitSelf: Lt === pt.LJ
```

#### 87. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L396-L397` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L396-L397) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L396-L397)

```diff
-           le === Qe.TE && (je.shakePlayerCamera(le, ne / 40, 200), Pe.i.iK("closeShopOnDamaged", null)), (0, Te.d)(le, Le.k) && Pe.i.iK("damagedByOtherPlayer", {
-             nQ: null,
+           Lt === pt.LJ && (ht.shakePlayerCamera(Lt, Ut / 40, 200), it.m.bm("closeShopOnDamaged", null)), (0, dt.e)(Lt, st.i) && it.m.bm("damagedByOtherPlayer", {
+             TA: null,
```

#### 88. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L399)

```diff
-             fa: ne
+             ih: Ut
```

#### 89. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L401) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L401)

```diff
-           const Ke = Qe.qL.nG(le);
+           const mt = pt.fC.EY(Lt);
```

#### 90. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L404)

```diff
-             ae && (0, qe.o)(Qe, qe.F, ee, 15), Re && (0, qe.o)(Qe, qe.u, ee, 10)
+             At && (0, ut.l)(pt, ut.A, tt, 15), bt && (0, ut.l)(pt, ut.o, tt, 10)
```

#### 91. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L406)

```diff
-         })), ee.uN(re.Pc, (ee => {
+         })), tt.SK(et.xc, (tt => {
```

#### 92. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L408-L410` → after: `L408-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L408-L410) · [Before (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L408-L410)

```diff
-             Cj: je,
-             yj: le,
-             Ij: Me
+             xt: ht,
+             Ht: Lt,
+             Vt: Rt
```

#### 93. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L412-L415` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L412-L415) · [Before (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L412-L415)

```diff
-           (0, ze.c)(Qe).setHealthFrac((0, Le.c)(je), Me), Pe.i.iK("lifeformHealthChanged", {
-             eId: (0, Le.c)(je),
-             yj: le,
-             Ij: Me
+           (0, Xt.d)(pt).setHealthFrac((0, st.b)(ht), Rt), it.m.bm("lifeformHealthChanged", {
+             eId: (0, st.b)(ht),
+             Ht: Lt,
+             Vt: Rt
```

#### 94. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L417)

```diff
-         })), ee.uN(re.J, (ee => {
+         })), tt.SK(et.J, (tt => {
```

#### 95. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L419-L420` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L419-L420) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L419-L420)

```diff
-             mQ: je,
-             pQ: le
+             tt: ht,
+             ht: Lt
```

#### 96. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L422-L424` → after: `L422-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L422-L424) · [Before (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L422-L424)

```diff
-           (0, Ye.e)().playerAttacked(Qe.TE, je, le)
-         })), ee.uN(re.pb, (() => {
-           const ee = Qe.qL.wae(Qe.TE);
+           (0, Gt.b)().playerAttacked(pt.LJ, ht, Lt)
+         })), tt.SK(et.gb, (() => {
+           const tt = pt.fC.oAt(pt.LJ);
```

#### 97. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L426)

```diff
-         })), ee.uN(re.Zb, (ee => {
+         })), tt.SK(et.Kb, (tt => {
```

#### 98. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L428-L433` → after: `L428-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L428-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L428-L433) · [Before (L428-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L428-L433)

```diff
-             DQ: Qe,
-             ej: je,
-             Qj: le,
-             jj: Me,
-             lj: ae,
-             Mj: Re
+             Ch: pt,
+             jh: ht,
+             Xh: Lt,
+             sh: Rt,
+             dh: At,
+             Wh: bt
```

#### 99. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L435) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L435)

```diff
-           Qe = (0, Le.c)(Qe), (0, Ye.e)().client.updateEffect(Qe, je, {
+           pt = (0, st.b)(pt), (0, Gt.b)().client.updateEffect(pt, ht, {
```

#### 100. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L441)

```diff
-         })), ee.uN(re.Zd, (ee => {
+         })), tt.SK(et.zd, (tt => {
```

#### 101. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L443-L444) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L443-L444)

```diff
-             DQ: Qe,
-             ej: je
+             Ch: pt,
+             jh: ht
```

#### 102. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L446-L448` → after: `L446-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L446-L448) · [Before (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L446-L448)

```diff
-           Qe = (0, Le.c)(Qe), (0, Ye.e)().client.removeEffect(Qe, je)
-         })), ee.uN(re.yf, (ee => {
-           Pe.i.iK("ttbEffectMultiplier", ee)
+           pt = (0, st.b)(pt), (0, Gt.b)().client.removeEffect(pt, ht)
+         })), tt.SK(et.cf, (tt => {
+           it.m.bm("ttbEffectMultiplier", tt)
```

#### 103. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L452-L461` → after: `L452-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L452-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L452-L461) · [Before (L452-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L452-L461)

```diff
-     var Ce = je(43010),
-       ye = je(40971),
-       Ie = je(3583),
-       He = je(41962),
-       se = je(39972),
-       be = je(39981),
-       de = je(40886),
-       ke = je(41004),
-       Oe = je(41970),
-       Xe = je(43014);
+     var Ft = ht(43330),
+       nt = ht(40455),
+       vt = ht(3639),
+       Zt = ht(42302),
+       yt = ht(40304),
+       Nt = ht(40308),
+       wt = ht(41202),
+       xt = ht(41307),
+       Ht = ht(42307),
+       Vt = ht(43336);
```

#### 104. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L464)

```diff
-         this.xi = ee, this.setUpQueuedEntity = Qe
+         this.FT = tt, this.setUpQueuedEntity = pt
```

#### 105. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L467-L469` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L467-L469) · [Before (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L467-L469)

```diff
-         const Qe = this.xi,
-           je = (0, Ye.e)();
-         ee.uN(re.bd, (ee => {
+         const pt = this.FT,
+           ht = (0, Gt.b)();
+         tt.SK(et.Mc, (tt => {
```

#### 106. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L474-L477` → after: `L474-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L474-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L474-L477) · [Before (L474-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L474-L477)

```diff
-           (0, ke.d)(je);
-           for (const Qe in le)(0, ke.c)(je, Qe, le[Qe]);
-           if ("canSee" in le && Qe.qL.aMe(je, "hidingMeshManager")) {
-             const ee = Qe.qL.getState(je, "hidingMeshManager");
+           (0, xt.f)(ht);
+           for (const pt in Lt)(0, xt.b)(ht, pt, Lt[pt]);
+           if ("canSee" in Lt && pt.fC.TRt(ht, "hidingMeshManager")) {
+             const tt = pt.fC.getState(ht, "hidingMeshManager");
```

#### 107. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L480)

```diff
-         })), ee.uN(re.E, (ee => {
+         })), tt.SK(et.D, (tt => {
```

#### 108. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L482-L483` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L482-L483) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L482-L483)

```diff
-             Ne: je,
-             Pe: le,
+             wh: ht,
+             xh: Lt,
```

#### 109. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L485-L488` → after: `L485-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L485-L488) · [Before (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L485-L488)

```diff
-             pe: ae,
-             ce: Re,
-             Se: ne,
-             he: re
+             Hh: At,
+             Vh: bt,
+             zh: Ut,
+             ah: et
```

#### 110. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L490-L498` → after: `L490-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L490-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L490-L498) · [Before (L490-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L490-L498)

```diff
-           je = (0, Le.c)(je);
-           const oe = null === Me && null !== ne ? (0, Ce.g)(ne, re) : Me;
-           (0, Ye.e)().client.gameRecorder.recordAnimateEntity(je, le, oe, ae, Re), (0, ze.c)(Qe).animations.animateEntity(je, le, Me, ae, Re, ne, re), null !== Me || je === Qe.TE && le === ye.f.Emote && (0, Ye.e)().client.cameraController.endTemporaryThirdPerson()
-         })), ee.uN(re.Fe, (ee => {
-           (0, Xe.c)(ee)
-         })), ee.uN(re.Gd, (ee => {
-           for (const Qe of ee)(0, He.w)(Qe);
-           Pe.i.iK("playerCosmeticsUpdated", ee, !0)
-         })), ee.uN(re.I, (ee => {
+           ht = (0, st.b)(ht);
+           const kt = null === Rt && null !== Ut ? (0, Ft.h)(Ut, et) : Rt;
+           (0, Gt.b)().client.gameRecorder.recordAnimateEntity(ht, Lt, kt, At, bt), (0, Xt.d)(pt).animations.animateEntity(ht, Lt, Rt, At, bt, Ut, et), null !== Rt || ht === pt.LJ && Lt === nt.c.Emote && (0, Gt.b)().client.cameraController.endTemporaryThirdPerson()
+         })), tt.SK(et.ie, (tt => {
+           (0, Vt.b)(tt)
+         })), tt.SK(et.id, (tt => {
+           for (const pt of tt)(0, Zt.B)(pt);
+           it.m.bm("playerCosmeticsUpdated", tt, !0)
+         })), tt.SK(et.F, (tt => {
```

#### 111. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L500-L504` → after: `L500-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L500-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L500-L504) · [Before (L500-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L500-L504)

```diff
-         })), ee.uN(re.dd, (ee => {
-           (0, qe.r)(Qe, (0, Ke.t)(ee))
-         })), ee.uN(re.gd, (ee => {
-           Ie.d[ee.aQ] ? (0, qe.r)(Qe, {
-             ...Ie.d[ee.aQ],
+         })), tt.SK(et.Oc, (tt => {
+           (0, ut.n)(pt, (0, mt.u)(tt))
+         })), tt.SK(et.Rc, (tt => {
+           vt.h[tt.Nh] ? (0, ut.n)(pt, {
+             ...vt.h[tt.Nh],
```

#### 112. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L507-L508` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L507-L508) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L507-L508)

```diff
-           }) : console.error(`Unknown preset id: ${ee.aQ}`)
-         })), ee.uN(re.Cd, (ee => {
+           }) : console.error(`Unknown preset id: ${tt.Nh}`)
+         })), tt.SK(et.hd, (tt => {
```

#### 113. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L511-L514` → after: `L511-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L511-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L511-L514) · [Before (L511-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L511-L514)

```diff
-             BQ: le,
-             zQ: Me,
-             LQ: ae,
-             TQ: Re
+             dA: Lt,
+             WA: Rt,
+             uA: At,
+             PA: bt
```

#### 114. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L516-L518` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L516-L518) · [Before (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L516-L518)

```diff
-             qQ: ne,
-             JQ: re
-           } = null !== Re && void 0 !== Re ? Re : {};
+             FA: Ut,
+             nA: et
+           } = null !== bt && void 0 !== bt ? bt : {};
```

#### 115. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L520-L523` → after: `L520-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L520-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L520-L523) · [Before (L520-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L520-L523)

```diff
-             UQ: oe
-           } = null !== Re && void 0 !== Re ? Re : {};
-           ne = null !== (Qe = ne) && void 0 !== Qe ? Qe : void 0, re = null !== (je = re) && void 0 !== je ? je : void 0, "string" === typeof oe && this.setUpQueuedEntity(oe), (0, Ye.e)().client.gameRecorder.recordPlaySound(le, Me, ae, Re), se.e.play((0, be.f)(le), Me, oe, ne, re … [truncated]
-         })), ee.uN(re.Jf, (ee => {
+             gA: kt
+           } = null !== bt && void 0 !== bt ? bt : {};
+           Ut = null !== (pt = Ut) && void 0 !== pt ? pt : void 0, et = null !== (ht = et) && void 0 !== ht ? ht : void 0, "string" === typeof kt && this.setUpQueuedEntity(kt), (0, Gt.b)().client.gameRecorder.recordPlaySound(Lt, Rt, At, bt), yt.c.play((0, Nt.e)(Lt), Rt, kt, Ut, et … [truncated]
+         })), tt.SK(et.kf, (tt => {
```

#### 116. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L531-L532` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L531-L532) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L531-L532)

```diff
-     var Ee = je(41656),
-       Ve = je(41601);
+     var zt = ht(41988),
+       Et = ht(41948);
```

#### 117. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L535)

```diff
-         this.xi = ee
+         this.FT = tt
```

#### 118. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L538-L539` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/195.js#L538-L539) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/195.js#L538-L539)

```diff
-         const Qe = this.xi,
-           je = (0, Ye.e)();
+         const pt = this.FT,
+           ht = (0, Gt.b)();
```
