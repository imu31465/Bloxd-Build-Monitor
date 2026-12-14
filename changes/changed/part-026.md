# Changed — Bundle Modifications Report (Part 026 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `26 / 106` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (166 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 130. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L3981-L4093` → after: `L1425-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1425-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1425-L1429) · [Before (L3981-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L3981-L4093)

```diff
-         atHome: wT
-       } = TT;
-       const {
-         t: NT
-       } = (0, kT.G)(), dT = (0, Ed.j)((0, uT.l)("runningSpeed"), (0, uT.l)("walkingSpeed")), rT = (0, dd.v)((0, md.g)().hudElements, "sprint"), YT = (0, GT.j)(Ed.b, (0, Ed.e)()), oT = (0, ew.b)();
-       return (0, yT.useEffect)((() => {
-         dT && !rT || (0, Ed.i)(!0)
-       }), [dT, rT]), (0, yT.useEffect)((() => () => {
-         (0, Ed.i)(!0)
-       }), []), !dT || oT ? null : (0, VT.jsx)("div", {
-         className: xT()("TouchSprintHit", {
-           AtHome: wT
-         }),
-         role: "switch",
-         "aria-checked": YT,
-         "aria-label": NT("touchKeys:sprint"),
- ... (97 more removed lines; see GitHub link above)
+         killerId: op,
+         eyebrow: gp,
+         title: ap,
+         detail: Bp,
+         state: Ip
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4095-L4794` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1431) · [Before (L4095-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L4095-L4794)

```diff
-       const YT = wT - yT,
-         GT = NT - rT,
-         oT = Math.min(1, xT / (Math.hypot(YT, GT) || 1));
-       dT.style.translate = `${YT*oT}px ${GT*oT}px`
-     }
-     var qd = NT(1860),
-       zd = NT(1720);
-     const sd = "threeFingerHintShown",
-       pd = {
-         android: "touchHint:threeFingerAndroid",
-         ios: "touchHint:threeFingerIos"
-       };
-     let nd = 0,
-       vd = !1;
- 
-     function Jd() {
- ... (684 more removed lines; see GitHub link above)
+       return (0, Dp.jsxs)(Tp.b, {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4797-L25769` → after: `L1434-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1434-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1434-L1462) · [Before (L4797-L25769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L4797-L25769)

```diff
-         className: "SeasonPassRespawnBanner",
-         children: [(0, VT.jsxs)("div", {
-           className: "SeasonPassRespawnBannerGained FullyFancyText",
-           children: [xT, YT && (0, VT.jsxs)("span", {
-             className: "SeasonPassRespawnBannerBoost",
-             children: [(0, VT.jsx)(PT.d, {
-               name: "angles-up"
-             }), " ", TT("seasonPass:xpBoostMultiplier", {
-               multiplier: YT.multiplier
-             })]
-           })]
-         }), yT && null !== rT && (0, VT.jsx)(Qy, {
-           config: yT,
-           view: dT,
-           xp: rT
-         })]
- ... (20957 more removed lines; see GitHub link above)
+         className: "MatchDeathKiller",
+         children: [null !== op && (0, Dp.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, Dp.jsx)(Op.c, {
+             playerId: op
+           })
+         }), null === op && (0, Dp.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, Dp.jsx)(Zp.e, {
+             name: "skull"
+           })
+         }), (0, Dp.jsxs)("div", {
+           className: "MatchDeathWho",
+           children: [gp && (0, Dp.jsx)("div", {
+             className: "MatchDeathEyebrow SmallTextBold",
+             children: gp
+ ... (13 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25772` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1465) · [Before (L25772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25772)

```diff
-   39583: (TT, wT, NT) => {
+   65353: (pp, op, gp) => {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25779-L25782` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1472) · [Before (L25779-L25782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25779-L25782)

```diff
-       p: () => MT,
-       s: () => ST,
-       u: () => AT,
-       y: () => FT
+       n: () => lp
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25784-L25800` → after: `L1474-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1474-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1474-L1481) · [Before (L25784-L25800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25784-L25800)

```diff
-     var dT = NT(6667);
-     const yT = 30,
-       rT = 4;
-     let xT = 0,
-       YT = [],
-       GT = !1,
-       oT = !1,
-       VT = Number.NEGATIVE_INFINITY,
-       hT = [];
- 
-     function mT() {
-       0 === xT && (GT = !1, oT = !1), xT++;
-       let TT = !1;
-       return () => {
-         TT || (TT = !0, xT--)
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

#### 136. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25803-L25811` → after: `L1484-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1484-L1485) · [Before (L25803-L25811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25803-L25811)

```diff
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yT;
-       xT + YT.length === 0 && (GT = !1);
-       const wT = {
-         fps: TT
-       };
-       return YT.push(wT), () => {
-         const TT = YT.indexOf(wT);
-         TT >= 0 && YT.splice(TT, 1)
-       }
+       const pp = (0, Op.i)("hiddenPlayerNames");
+       return (0, Zp.useCallback)((op => "" === op ? "" : (0, Bp.d)(op, pp)), [pp])
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25815` → after: `L1489-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1489-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1489-L1496) · [Before (L25815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25815)

```diff
-       TT && (oT = !0)
+       var op;
+       let {
+         playerId: gp
+       } = pp;
+       const Zp = null === (op = (0, Op.i)("players").byId[gp]) || void 0 === op ? void 0 : op.cosmetics;
+       return (0, Ip.jsx)(Dp.d, {
+         cosmetics: null !== Zp && void 0 !== Zp ? Zp : {}
+       })
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25819-L25823` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1500) · [Before (L25819-L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25819-L25823)

```diff
-       return oT
-     }
- 
-     function RT(TT) {
-       GT = TT
+       return (0, Op.h)("players", (pp => pp.localId))
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25827` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1504) · [Before (L25827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25827)

```diff
-       return xT > 0
+       return (0, Op.h)("connectedGame", (pp => pp.replay))
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25831` → after: `L1508-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1508-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1508-L1528) · [Before (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25831)

```diff
-       return (0, dT.c)(TT), !(xT + YT.length > 0 && (GT || TT - VT < 1e3 / Math.min(xT > 0 ? yT : 1 / 0, ...YT.map((TT => TT.fps))) - rT)) && (VT = TT, !0)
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

#### 141. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25835-L25848` → after: `L1532-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1532-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1532-L1538) · [Before (L25835-L25848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25835-L25848)

```diff
-       return hT.push(TT), () => {
-         hT = hT.filter((wT => wT !== TT))
-       }
-     }
- 
-     function MT() {
-       if (0 === hT.length) return;
-       const TT = hT;
-       hT = [];
-       for (const NT of TT) try {
-         NT()
-       } catch (wT) {
-         console.warn("[bloxd-previews] an after-draw callback threw", wT)
-       }
+       let {
+         children: op
+       } = pp;
+       return (0, Ip.jsx)("div", {
+         className: "MatchResultsTitle FullyFancyText",
+         children: op
+       })
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25851-L25854` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1541) · [Before (L25851-L25854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25851-L25854)

```diff
-   39985: (TT, wT, NT) => {
-     function dT(TT) {
-       return "fetch" === TT || "timeout" === TT || "integrity" === TT ? "download" : "browser"
-     }
+   65417: (pp, op, gp) => {
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25856-L25863` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1543) · [Before (L25856-L25863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25856-L25863)

```diff
-       d: () => yT,
-       g: () => GT,
-       i: () => VT,
-       m: () => YT,
-       o: () => xT,
-       r: () => oT,
-       u: () => dT,
-       v: () => rT
+       e: () => zp
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25865-L25900` → after: `L1545-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1545-L1546) · [Before (L25865-L25900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25865-L25900)

```diff
-     const yT = "https://discord.gg/playbloxd";
- 
-     function rT(TT, wT) {
-       return "download" === TT ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === TT || "noContext" === TT || "graphicsLost" === TT ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${TT}Title`,
-         help: `wasmUnsupported:${TT}Help${wT?"App":""}`,
-         helpValues: {},
- ... (20 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(4273);
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25903-L25951` → after: `L1549-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1549-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1549-L1555) · [Before (L25903-L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25903-L25951)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${TT}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
-     }
- 
-     function GT(TT, wT) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: wT ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
- ... (33 more removed lines; see GitHub link above)
+       (0, Zp.useEffect)((() => {
+         if (!pp) return;
+         const op = (0, Tp.J)(Tp.E);
+         return () => {
+           op(), (0, Tp.l)()
+         }
+       }), [pp])
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25954` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1558) · [Before (L25954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25954)

```diff
-   39686: (TT, wT, NT) => {
+   65410: (pp, op, gp) => {
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25956-L25969` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1560-L1561) · [Before (L25956-L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25956-L25969)

```diff
-       D: () => ST,
-       H: () => AT,
-       I: () => uT,
-       c: () => yT,
-       f: () => BT,
-       j: () => xT,
-       l: () => FT,
-       n: () => MT,
-       o: () => mT,
-       r: () => fT,
-       u: () => rT,
-       w: () => VT,
-       y: () => hT,
-       z: () => DT
+       b: () => zp,
+       d: () => Op
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25971-L25991` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1563-L1564) · [Before (L25971-L25991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25971-L25991)

```diff
-     var dT = NT(2443);
-     const yT = [{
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
- ... (5 more removed lines; see GitHub link above)
+     var Zp = gp(64);
+     const Tp = 3e3;
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25994-L26048` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1567) · [Before (L25994-L26048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L25994-L26048)

```diff
-       const {
-         numLines: NT,
-         charsPerLine: dT
-       } = yT[wT];
-       return kT(TT, NT, dT, !1)
-     }
-     const YT = 7 / 8,
-       GT = .25,
-       oT = 8;
- 
-     function VT(TT, wT) {
-       return {
-         width: Math.min(TT, oT) - 2 * GT,
-         height: Math.min(wT, oT) - 2 * GT
-       }
-     }
- ... (39 more removed lines; see GitHub link above)
+       return pp >= op - Tp
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26052` → after: `L1571-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1571-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1571-L1579) · [Before (L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26052)

```diff
-       return TT.slice(0, DT(wT))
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

#### 151. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26055-L26069` → after: `L1588-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1588-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1588-L1590) · [Before (L26055-L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26055-L26069)

```diff
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       YY: {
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

#### 152. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26073-L26077` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1594) · [Before (L26073-L26077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26073-L26077)

```diff
-       const {
-         numLines: NT,
-         charsPerLine: dT
-       } = uT[wT];
-       return kT(TT, NT, dT, !1)
+       (0, Zp.d)(null === op ? null : pp, op, Tp)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26080-L26086` → after: `L1606-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1606-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1606-L1643) · [Before (L26080-L26086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26080-L26086)

```diff
-     function kT(TT, wT, NT, dT, yT) {
-       (yT || dT) && (TT = TT.slice(0, null !== yT && void 0 !== yT ? yT : wT * NT));
-       const rT = TT.split("\n");
-       if (rT.length > wT && rT.splice(wT, rT.length - wT), !dT)
-         for (let xT = 0; xT < rT.length; xT++) {
-           const TT = rT[xT];
-           TT.length > NT && (rT[xT] = TT.substring(0, NT), rT.length < wT && rT.splice(xT + 1, 0, TT.substring(NT)))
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
+ ... (22 more added lines; see GitHub link above)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26088` → after: `L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1645) · [Before (L26088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26088)

```diff
-       return rT.join("\n")
+       }), [pp, op, gp])
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26091-L26098` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1648) · [Before (L26091-L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26091-L26098)

```diff
-   40702: (TT, wT, NT) => {
-     function dT(TT, wT) {
-       return null === TT || null === wT ? TT === wT : TT[0] === wT[0] && TT[1] === wT[1] && TT[2] === wT[2]
-     }
- 
-     function yT(TT) {
-       return [TT[0] + .5, TT[1] + .5, TT[2] + .5]
-     }
+   65402: (pp, op, gp) => {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26109-L26191` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1652) · [Before (L26109-L26191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26109-L26191)

```diff
-     const dT = {
-         files: {
-           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
-           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
-         },
-         dependencies: [],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
-       },
-       yT = {
-         files: {
-           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
-         },
-         dependencies: ["helpers"],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
- ... (67 more removed lines; see GitHub link above)
+     var Zp = gp(64);
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26194-L26206` → after: `L1655-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1655-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1655-L1663) · [Before (L26194-L26206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26194-L26206)

```diff
-       const wT = [],
-         NT = new Set,
-         dT = TT => {
-           if (NT.has(TT)) return;
-           const yT = YT[TT];
-           if (yT) {
-             NT.add(TT);
-             for (const TT of yT.dependencies) dT(TT);
-             wT.push(TT)
-           }
-         };
-       for (const yT of TT) dT(yT);
-       return wT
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

#### 158. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26209` → after: `L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1666) · [Before (L26209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26209)

```diff
-   40643: (TT, wT, NT) => {
+   41109: (pp, op, gp) => {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26211-L26219` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1668-L1669) · [Before (L26211-L26219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26211-L26219)

```diff
-       b: () => GT,
-       c: () => YT,
-       e: () => xT,
-       h: () => rT,
-       k: () => oT,
-       l: () => VT,
-       o: () => BT,
-       r: () => WT,
-       s: () => mT
+       d: () => Tp,
+       e: () => zp
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26221-L26259` → after: `L1671-L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1671-L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1671-L1694) · [Before (L26221-L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26221-L26259)

```diff
-     var dT = NT(757);
-     const yT = ["quickjs", "ses"];
- 
-     function rT(TT) {
-       return yT.includes(TT)
-     }
- 
-     function xT(TT) {
-       return TT === dT.f || TT === dT.j
-     }
- 
-     function YT(TT, wT) {
-       return TT === dT.f && wT === dT.j || TT === dT.j && wT === dT.f
-     }
- 
-     function GT(TT) {
- ... (23 more removed lines; see GitHub link above)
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
+       }
+       claim(pp) {
+         return this.set(pp), () => {
+           this.value === pp && this.set(null)
+         }
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26263-L26267` → after: `L1698-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1698-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1698-L1701) · [Before (L26263-L26267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26263-L26267)

```diff
-       if (!TT.startsWith(hT)) return null;
-       const wT = TT.slice(hT.length);
-       return function(TT) {
-         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(TT)
-       }(wT) ? wT : null
+       const [op, gp] = (0, Zp.useState)((() => pp.get()));
+       return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
+         gp(pp.get())
+       })))), [pp]), op
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26270` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1704) · [Before (L26270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26270)

```diff
-   40649: (TT, wT, NT) => {
+   65346: (pp, op, gp) => {
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26274-L26276` → after: `L1709-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1709-L1710) · [Before (L26274-L26276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26274-L26276)

```diff
-       j: () => xT,
-       m: () => GT,
-       o: () => rT
+       l: () => Zp,
+       p: () => Tp
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26278-L26281` → after: `L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1712) · [Before (L26278-L26281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26278-L26281)

```diff
-     var dT = NT(4075);
-     const yT = 5,
-       rT = "[SCHEMATIC]",
-       xT = 1024e4;
+     const Zp = "lobbyMapVote";
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26283-L26288` → after: `L1714-L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1714-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1714-L1716) · [Before (L26283-L26288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26283-L26288)

```diff
-     function YT(TT) {
-       return TT.endsWith(".bloxdschem") && (0, dT.r)(TT.slice(0, -11) + ".ts") && TT.length <= 64
-     }
- 
-     function GT(TT) {
-       return Object.fromEntries(Object.keys(TT).map((TT => [TT, rT])))
+     function Tp(pp, op) {
+       const gp = pp.reduce(((pp, op) => pp + op[5]), 0);
+       return 0 === gp ? 0 === pp.length ? 0 : Math.round(100 / pp.length) : Math.round(pp[op][5] / gp * 100)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L26290-L26311` → after: `L1718-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L1718-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/139.js#L1718-L1720) · [Before (L26290-L26311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/139.js#L26290-L26311)

```diff
-   },
-   40314: () => {},
-   12856: TT => {
-     TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
-   },
-   20684: TT => {
-     TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
-   },
-   22562: TT => {
-     TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
-   },
-   22565: TT => {
-     TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
-   },
-   22571: TT => {
-     TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
- ... (6 more removed lines; see GitHub link above)
+     const zp = "lobbyMapAdd",
+       Op = "lobbyMapAddShown",
+       Dp = "addMapToVote"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L2)

```diff
- export const ids = [140];
+ export const ids = [87, 140];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L4)

```diff
-   37007: (TT, wT, NT) => {
+   41750: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L6)

```diff
-       e: () => GT
+       e: () => rp,
+       i: () => Sp,
+       k: () => vp,
+       m: () => Up,
+       n: () => Vp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L8-L12` → after: `L12-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L12-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L12-L139) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L8-L12)

```diff
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(78),
-       xT = NT(6542),
-       YT = NT(1513);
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L16-L17` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L143) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L16-L17)

```diff
-         locked: wT,
-         children: NT
+         index: op
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L19-L29` → after: `L145-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L145-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L145-L164) · [Before (L19-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L19-L29)

```diff
-       const dT = (0, rT.useRef)(null),
-         GT = (0, xT.f)(dT, "y");
-       return (0, YT.jsx)("div", {
-         ref: dT,
-         className: yT()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: GT.before,
-           CreateCustomLobbyBodyMoreBelow: GT.after
-         }),
-         "data-pad-ignore": wT || void 0,
-         children: NT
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L32-L34` → after: `L167-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L167-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L167-L175) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L32-L34)

```diff
-   40135: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       showFirstWorldSetupV2Popup: () => RT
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L36-L49` → after: `L177-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L177-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L177-L192) · [Before (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L36-L49)

```diff
-     NT(7383), NT(36984);
-     var dT = NT(6587),
-       yT = NT(78),
-       rT = NT(2918),
-       xT = NT(1414),
-       YT = NT(1720),
-       GT = NT(37007),
-       oT = NT(7387),
-       VT = NT(1828),
-       hT = NT(1535),
-       mT = NT(2820),
-       WT = NT(37001),
-       BT = NT(6579),
-       FT = NT(1513);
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L52-L64` → after: `L195-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L195-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L195-L226) · [Before (L52-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L52-L64)

```diff
-       const wT = {
-         requested: !1,
-         closed: !1
-       };
-       YT.NotificationProvider.showCustomPopup({
-         body: NT => (0, FT.jsx)(ST, {
-           flow: wT,
-           close: NT,
-           ...TT
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           wT.closed = !0, wT.requested || (0, BT.m)("none")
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L71-L76` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L237-L238) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L71-L76)

```diff
-         flow: wT,
-         close: NT,
-         onCreating: YT,
-         onCreated: RT,
-         onFailedClosed: ST,
-         join: AT
+         children: op,
+         placement: gp = "bottom"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L79-L80` → after: `L289-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L289-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L289-L301) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L79-L80)

```diff
-         t: DT
-       } = (0, xT.G)(), [MT, uT] = (0, yT.useState)(dT.w), [fT, kT] = (0, yT.useState)(!1), [XT, UT] = (0, yT.useState)(""), lT = (0, mT.c)();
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L82-L96` → after: `L303-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L303-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L303-L314) · [Before (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L82-L96)

```diff
-         (0, BT.q)()
-       }), []);
-       const bT = TT => ({
-         isEnabled: () => MT.plugins[TT],
-         PU: wT => {
-           (0, BT.o)({
-             plugin: TT,
-             enabled: wT
-           }), uT({
-             ...MT,
-             plugins: {
-               ...MT.plugins,
-               [TT]: wT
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L98` → after: `L316-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L316-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L316-L366) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L98)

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

#### 14. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L100-L106` → after: `L368-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L368-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L368-L381) · [Before (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L100-L106)

```diff
-         className: "CreateCustomLobby",
-         children: [(0, FT.jsx)(hT.b, {
-           children: DT("homePage:myWorld")
-         }), (0, FT.jsx)(GT.e, {
-           locked: fT,
-           children: (0, FT.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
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
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L108-L139` → after: `L383-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L383-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L383-L387) · [Before (L108-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L108-L139)

```diff
-               value: MT.defaultGamemode,
-               onChange: TT => {
-                 (0, dT.A)(TT) && TT !== MT.defaultGamemode && ((0, BT.o)({
-                   defaultGamemode: TT
-                 }), uT({
-                   ...MT,
-                   defaultGamemode: TT
-                 }))
-               },
-               showAll: !1,
-               disabled: fT
-             }), (0, FT.jsx)(WT.d, {
-               mapTypes: dT.j,
-               value: MT.mapType,
-               onChange: TT => {
-                 (0, dT.C)(TT) && TT !== MT.mapType && ((0, BT.o)({
- ... (16 more removed lines; see GitHub link above)
+               noaAction: "left"
+             }), (0, vp.jsx)(Cp.c, {
+               noaAction: "backward"
+             }), (0, vp.jsx)(Cp.c, {
+               noaAction: "right"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L185-L197` → after: `L400-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L400-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L400-L427) · [Before (L185-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L185-L197)

```diff
-       } = (0, xT.G)(), yT = (TT.advancedMode ? oT.map((wT => [wT, TT.callbacks[wT]])) : rT.l.map((wT => [wT, TT.callbacks[wT]]))).map((TT => {
-         let [NT, dT] = TT;
-         return (0, GT.jsx)(hT, {
-           plugin: NT,
-           callbacks: dT,
-           disabled: wT
-         }, NT)
-       }));
-       return NT ? (0, GT.jsx)("div", {
-         className: "PluginsGrid",
-         children: yT
-       }) : (0, GT.jsxs)("div", {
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

#### 17. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L199-L203` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L429) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L199-L203)

```diff
-           className: "SectionTitle",
-           children: dT("worldBuilder:pluginsSection")
-         }), (0, GT.jsx)(YT.d, {
-           level: 2,
-           className: "PluginsGrid SectionBody",
+           className: "KeyHeader",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L211-L216` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L439) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L211-L216)

```diff
-         plugin: wT,
-         callbacks: {
-           isEnabled: NT,
-           PU: dT
-         },
-         disabled: rT
+         showingMovementControls: op
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L219-L250` → after: `L442-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L442-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L442-L480) · [Before (L219-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L219-L250)

```diff
-         t: oT
-       } = (0, xT.G)(), VT = NT();
-       return (0, GT.jsxs)(YT.d, {
-         level: 2,
-         className: yT()("PluginCard", {
-           PluginCardEnabled: VT,
-           PluginCardDisabledForm: rT
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": rT || void 0,
-         onClick: () => {
-           rT || dT(!VT)
-         },
-         children: [(0, GT.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, GT.jsx)("img", {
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L254-L270` → after: `L512-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L512-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L512-L539) · [Before (L254-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L254-L270)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       WT = {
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L272` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L541) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L272)

```diff
-   37001: (TT, wT, NT) => {
+   41281: (pp, op, gp) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L277-L278` → after: `L545-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L545-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L545-L548) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L277-L278)

```diff
-     var dT = NT(1501),
-       yT = (NT(78), NT(1318)),
+     gp(41279);
+     var Zp = gp(2470),
+       Tp = gp(64),
+       zp = gp(1396),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L280-L283` → after: `L550-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L550-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L550-L805) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L280-L283)

```diff
-       xT = NT(6587),
-       YT = NT(425),
-       GT = NT(1414),
-       oT = NT(1513);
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

#### 24. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L287-L290` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L809) · [Before (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L287-L290)

```diff
-         value: wT,
-         onChange: NT,
-         showAll: yT,
-         disabled: VT = !1
+         goals: op
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L294` → after: `L813-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L813-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L813-L816) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L294)

```diff
-       } = (0, GT.G)();
+       } = (0, Rp.D)(), {
+         steps: Zp,
+         current: Tp
+       } = op, zp = Zp.filter((pp => pp.done)).length, Dp = Zp[Tp];
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L296-L297` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L818-L819) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L296-L297)

```diff
-         className: rT()("BloxdForm GamemodeForm", {
-           BasicOptions: !yT
+         className: Op()("StarterGoalsCard", {
+           AllDone: void 0 === Dp
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L299-L319` → after: `L821-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L821-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L821-L845) · [Before (L299-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L299-L319)

```diff
-         children: [(0, oT.jsx)("div", {
-           className: "SectionTitle",
-           children: hT("classic:defaultGamemode")
-         }), (0, oT.jsx)(dT.d, {
-           level: 2,
-           className: "SectionBody",
-           children: xT.F.map((TT => yT || (0, xT.A)(TT) ? (0, oT.jsx)("button", {
-             type: "button",
-             className: rT()("WorldGamemode", {
-               Selected: wT === TT
-             }),
-             disabled: VT,
-             onClick: () => {
-               NT(TT)
-             },
-             style: {
- ... (5 more removed lines; see GitHub link above)
+         children: [(0, Ip.jsxs)("div", {
+           className: "StarterGoalsHeader",
+           children: [(0, Ip.jsx)("span", {
+             children: gp("classicGame:starterGoalsTitle")
+           }), (0, Ip.jsxs)("span", {
+             children: [zp, "/", Zp.length]
+           })]
+         }), Dp && (0, Ip.jsxs)("div", {
+           className: "StarterGoalsStep",
+           children: [(0, Ip.jsx)("div", {
+             className: "StarterGoalsIcon",
+             children: (0, Ip.jsx)(Xp.b, {
+               itemName: Dp.icon,
+               amount: 0
+             })
+           }), (0, Ip.jsxs)("div", {
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L325-L330` → after: `L959-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L959-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L959-L963) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L325-L330)

```diff
-         mapTypes: wT,
-         value: NT,
-         onChange: yT,
-         showAll: VT,
-         disabled: hT = !1,
-         children: mT
+         idx: op,
+         draggedInfo: gp,
+         specialItemInfo: Zp,
+         craftFlyHoldbackInfo: Tp,
+         ...zp
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L332-L334` → after: `L965-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L965-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L965-L1018) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L332-L334)

```diff
-       const {
-         t: WT
-       } = (0, GT.G)();
+       const Op = op === fp ? Zp : null;
+       return (0, Ip.jsx)(To, {
+         idx: op,
+         draggedHeld: po(gp, op),
+         specialHeld: po(Zp, op),
+         craftHeld: po(Tp, op),
+         specialName: null === Op || void 0 === Op ? void 0 : Op.name,
+         specialAmount: null === Op || void 0 === Op ? void 0 : Op.amount,
+         specialAttributes: null === Op || void 0 === Op ? void 0 : Op.attributes,
+         ...zp
+       })
+     }
+     const To = (0, Tp.memo)((function(pp) {
+       var op, gp, Zp;
+       let {
+         idx: Tp,
+ ... (38 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L336-L337` → after: `L1020-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1020-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L1020-L1024) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L336-L337)

```diff
-         className: rT()("BloxdForm MapTypeForm", {
-           BasicOptions: !VT
+         className: Op()("InvenItem", {
+           Highlighted: Wp && cp,
+           Selected: dp,
+           HotbarHighlighted: Vp,
+           HoverDisabled: vp
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L339-L359` → after: `L1026-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1026-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L1026-L1148) · [Before (L339-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L339-L359)

```diff
-         children: [(0, oT.jsx)("div", {
-           className: "SectionTitle",
-           children: WT("customLobby:mapType")
-         }), (0, oT.jsx)(dT.d, {
-           level: 2,
-           className: "SectionBody",
-           children: wT.map((TT => VT || (0, xT.C)(TT) ? (0, oT.jsx)("button", {
-             type: "button",
-             className: rT()("MapType", {
-               Selected: NT === TT
-             }),
-             disabled: hT,
-             onClick: () => {
-               yT(TT)
-             },
-             style: {
- ... (5 more removed lines; see GitHub link above)
+         onPointerEnter: () => {
+           null === zp || void 0 === zp || zp(!0)
+         },
+         onPointerLeave: () => {
+           null === zp || void 0 === zp || zp(!1)
+         },
+         onPointerDown: Dp,
+         onPointerUp: ap,
+         "data-inven-idx": Tp,
+         children: [Wp && (0, Ip.jsx)(Xp.b, {
+           itemName: null !== (Zp = yp) && void 0 !== Zp ? Zp : Ap,
+           amount: np,
+           enchantmentTier: kp,
+           bar: Mp
+         }), Wp && Rp && (0, Ip.jsx)("div", {
+           className: "InvenItemNewDot"
+ ... (107 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L363-L364` → after: `L20193-L20195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R20193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L20193-L20195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/140.js#L20193-L20195) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/140.js#L363-L364)

```diff
-   7383: () => {},
-   36984: () => {}
+   23121: pp => {
+     pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L4)

```diff
-   37007: (TT, wT, NT) => {
+   41309: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L6)

```diff
-       e: () => GT
+       b: () => Up
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L8)

```diff
-     var dT = NT(1318),
+     var Zp = gp(1607),
+       Tp = gp(64),
+       zp = gp(79),
+       Op = gp(1521),
+       Dp = gp(1396),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L10-L12` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L14-L21) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L10-L12)

```diff
-       rT = NT(78),
-       xT = NT(6542),
-       YT = NT(1513);
+       Bp = gp(2348),
+       Ip = gp(1875),
+       lp = gp(1631),
+       bp = gp(1981),
+       jp = gp(2255),
+       qp = gp(1977),
+       Cp = gp(1620);
+     const ip = 14;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L16-L85` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L25-L27) · [Before (L16-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L16-L85)

```diff
-         locked: wT,
-         children: NT
-       } = TT;
-       const dT = (0, rT.useRef)(null),
-         GT = (0, xT.f)(dT, "y");
-       return (0, YT.jsx)("div", {
-         ref: dT,
-         className: yT()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: GT.before,
-           CreateCustomLobbyBodyMoreBelow: GT.after
-         }),
-         "data-pad-ignore": wT || void 0,
-         children: NT
-       })
-     }
-   },
- ... (54 more removed lines; see GitHub link above)
+         className: op,
+         triggerElementRef: gp,
+         options: Dp
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L89` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L31-L34) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L89)

```diff
-       } = (0, xT.G)(), [uT, fT] = (0, yT.useState)(dT.w), [kT, XT] = (0, yT.useState)(!1), [UT, lT] = (0, yT.useState)(!1), [bT, gT] = (0, yT.useState)(""), eT = (0, yT.useRef)(performance.now()), LT = (0, WT.c)();
+       } = (0, Op.D)(), [rp, dp] = (0, Tp.useState)(!1), [Vp, vp] = (0, Tp.useState)({
+         x: 0,
+         y: 0
+       }), Sp = (0, Tp.useRef)(null);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L91` → after: `L36-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L36-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L36-L622) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L91)

```diff
-         (0, FT.q)()
+         let pp = null;
+         const op = op => {
+             pp = {
+               x: op.clientX,
+               y: op.clientY
+             }
+           },
+           Zp = op => {
+             if (null === pp || !(0, qp.d)(pp, op)) return;
+             pp = null;
+             const gp = ip * (0, Bp.getRemInPx)();
+             vp({
+               x: Math.min(op.clientX, window.innerWidth - gp - 5),
+               y: op.clientY
+             }), dp((pp => !pp))
+           },
+ ... (571 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L93-L105` → after: `L624-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L624-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L624-L632) · [Before (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L93-L105)

```diff
-       const ET = () => (performance.now() - eT.current) / 1e3,
-         iT = TT => ({
-           isEnabled: () => uT.plugins[TT],
-           PU: wT => {
-             (0, FT.o)({
-               plugin: TT,
-               enabled: wT
-             }), fT({
-               ...uT,
-               plugins: {
-                 ...uT.plugins,
-                 [TT]: wT
-               }
+       const Vp = {
+           icon: "flag",
+           text: "Report",
+           onClick: () => {
+             Dp.e.Zl("OpenReportMenu", {
+               playerEId: op,
+               playerName: gp,
+               dD: null,
+               serverChatMsgId: null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L108-L131` → after: `L635-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L635-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L635-L664) · [Before (L108-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L108-L131)

```diff
-         }),
-         cT = TT => {
-           (0, FT.g)(TT, ET()), wT.requested = !0, lT(!0), YT(!0), gT(""), (0, FT.p)(uT), rT.d.createPersonalWorld(uT).then((TT => {
-             YT(!1);
-             const dT = ST(TT);
-             !wT.closed && LT.current ? (NT(), DT(TT)) : dT || (0, FT.m)("gh")
-           }), (TT => {
-             if (console.error("Failed to create personal world:", TT), YT(!1), wT.requested = !1, wT.closed || !LT.current) return (0, FT.m)("none"), void AT(TT);
-             gT(TT.message), lT(!1)
-           }))
-         };
-       (0, yT.useLayoutEffect)((() => {
-         wT.requestClose = TT => {
-           if (wT.requested || bT) return (0, FT.g)(TT, ET()), void NT();
-           cT(TT)
-         }
- ... (8 more removed lines; see GitHub link above)
+         },
+         vp = () => ({
+           ...(0, bp.f)(op, gp),
+           showLocation: !1,
+           status: null,
+           extraActions: [Vp],
+           moderationActions: null === gp ? [] : (0, ip.c)(gp),
+           friendRequestSource: "leaderboard"
+         });
+       return (0, Fp.jsxs)("tr", {
+         ref: dp,
+         "data-pad-focusable": zp || void 0,
+         [lp.h]: zp || void 0,
+         onClick: zp ? () => {
+           var pp;
+           lp.e.toggle(dp, {
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L133-L156` → after: `L666-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L666-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L666-L672) · [Before (L133-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L133-L156)

```diff
-             className: "FirstWorldSetupSummary",
-             children: KT
-           }), (0, RT.jsx)(hT.m, {
-             className: "FirstWorldSetupPlay",
-             padDefaultFocus: !0,
-             loading: UT,
-             onClick: () => {
-               cT("play")
-             },
-             children: MT("general:play")
-           }), bT && (0, RT.jsx)("div", {
-             className: "CreateCustomLobbyError AnimFadeInScaleUp",
-             children: bT
-           }), (0, RT.jsxs)("button", {
-             type: "button",
-             className: "FirstWorldSetupCustomise",
- ... (8 more removed lines; see GitHub link above)
+             className: "LobbyLeaderboardValueText",
+             children: ap(op, pp)
+           }), (0, Fp.jsx)("div", {
+             className: "LobbyLeaderboardValueBg",
+             style: {
+               backgroundColor: rp[op]
+             }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L158-L196` → after: `L674-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L674-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L674-L681) · [Before (L158-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L158-L196)

```diff
-         }), kT && (0, RT.jsx)(GT.e, {
-           locked: UT,
-           children: (0, RT.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, RT.jsx)(BT.c, {
-               value: uT.defaultGamemode,
-               onChange: TT => {
-                 (0, dT.A)(TT) && TT !== uT.defaultGamemode && ((0, FT.o)({
-                   defaultGamemode: TT
-                 }), fT({
-                   ...uT,
-                   defaultGamemode: TT
-                 }))
-               },
-               showAll: !1,
-               disabled: UT
- ... (23 more removed lines; see GitHub link above)
+         }, pp))), Tp && !zp && (0, Fp.jsx)(Ip.b, {
+           className: "LobbyLeaderboardRowFloatingActions",
+           triggerElementRef: dp,
+           options: [{
+             icon: Vp.icon,
+             text: Vp.text,
+             onPointerDown: Vp.onClick
+           }, ...null === gp || Rp.featureFlags.useSocialFeatures ? [] : (0, Cp.e)(null, gp)]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L200-L398` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/141.js#L685) · [Before (L200-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/141.js#L200-L398)

```diff
-   },
-   7387: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => VT
-     });
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(6587),
-       xT = NT(1414),
-       YT = NT(1501),
-       GT = NT(1513);
-     const oT = [...rT.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function VT(TT) {
-       const {
-         disabled: wT,
- ... (183 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L19)

```diff
-   7445: (TT, wT) => {
-     wT.e = function(TT, wT) {
-       if (TT && wT) {
-         var NT = Array.isArray(wT) ? wT : wT.split(","),
-           dT = TT.name || "",
-           yT = (TT.type || "").toLowerCase(),
-           rT = yT.replace(/\/.*$/, "");
-         return NT.some((function(TT) {
-           var wT = TT.trim().toLowerCase();
-           return "." === wT.charAt(0) ? dT.toLowerCase().endsWith(wT) : wT.endsWith("/*") ? rT === wT.replace(/\/.*$/, "") : yT === wT
-         }))
-       }
-       return !0
-     }
-   },
-   7414: (TT, wT, NT) => {
+   7561: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L21` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L6-L8) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L21)

```diff
-       b: () => Ww
+       e: () => bp,
+       i: () => lp,
+       j: () => jp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L23-L25` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L10-L17) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L23-L25)

```diff
-     var dT = NT(78),
-       yT = NT(7422),
-       rT = NT.n(yT);
+     var Zp = gp(1607),
+       Tp = (gp(7569), gp(1521)),
+       zp = gp(1396),
+       Op = gp.n(zp),
+       Dp = gp(1847),
+       ap = (gp(64), gp(6499)),
+       Bp = gp(1875),
+       Ip = gp(1620);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L27-L52` → after: `L19-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L19-L53) · [Before (L27-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L27-L52)

```diff
-     function xT(TT, wT, NT, dT) {
-       return new(NT || (NT = Promise))((function(yT, rT) {
-         function xT(TT) {
-           try {
-             GT(dT.next(TT))
-           } catch (wT) {
-             rT(wT)
-           }
-         }
- 
-         function YT(TT) {
-           try {
-             GT(dT.throw(TT))
-           } catch (wT) {
-             rT(wT)
-           }
- ... (10 more removed lines; see GitHub link above)
+     function lp(pp) {
+       let {
+         children: op,
+         label: gp,
+         className: zp,
+         circleInfoText: ap,
+         disabled: lp,
+         onLabelClick: bp
+       } = pp;
+       const {
+         t: jp
+       } = (0, Tp.D)(), qp = (0, Ip.jsxs)(Zp.b, {
+         level: 2,
+         surface: "panel",
+         className: Op()("Label", {
+           ClickableLabel: void 0 !== bp
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L55-L60` → after: `L56-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L56-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L56-L69) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L55-L60)

```diff
-     function YT(TT, wT) {
-       var NT, dT, yT, rT, xT = {
-         label: 0,
-         sent: function() {
-           if (1 & yT[0]) throw yT[1];
-           return yT[1]
+     function bp(pp) {
+       let {
+         checked: op,
+         setChecked: gp,
+         disabled: Tp = !1
+       } = pp;
+       return (0, Ip.jsx)(Zp.b, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": Tp || void 0,
+         onClick: pp => {
+           Tp || gp(!op)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L62-L128` → after: `L71-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L71-L78) · [Before (L62-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L62-L128)

```diff
-         trys: [],
-         ops: []
-       };
-       return rT = {
-         next: YT(0),
-         throw: YT(1),
-         return: YT(2)
-       }, "function" === typeof Symbol && (rT[Symbol.iterator] = function() {
-         return this
-       }), rT;
- 
-       function YT(YT) {
-         return function(GT) {
-           return function(YT) {
-             if (NT) throw new TypeError("Generator is already executing.");
-             for (; rT && (rT = 0, YT[0] && (xT = 0)), xT;) try {
- ... (51 more removed lines; see GitHub link above)
+         children: (0, Ip.jsx)(ap.d, {
+           checked: op,
+           onChange: pp => {
+             gp(pp.target.checked)
+           },
+           disabled: Tp
+         })
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L132-L151` → after: `L81-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L81-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L81-L101) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L132-L151)

```diff
-     function GT(TT, wT) {
-       var NT = "function" === typeof Symbol && TT[Symbol.iterator];
-       if (!NT) return TT;
-       var dT, yT, rT = NT.call(TT),
-         xT = [];
-       try {
-         for (;
-           (void 0 === wT || wT-- > 0) && !(dT = rT.next()).done;) xT.push(dT.value)
-       } catch (YT) {
-         yT = {
-           error: YT
-         }
-       } finally {
-         try {
-           dT && !dT.done && (NT = rT.return) && NT.call(rT)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function jp(pp) {
+       let {
+         checked: op,
+         setChecked: gp,
+         disabled: Zp
+       } = pp;
+       return (0, Ip.jsx)("div", {
+         className: Op()("SwitchContainer", {
+           SwitchContainerDisabled: Zp
+         }),
+         onClick: () => {
+           Zp || gp(!op)
+         },
+         children: (0, Ip.jsx)(ap.d, {
+           checked: op,
+           onChange: pp => {
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L154-L157` → after: `L116-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L116-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L116-L143) · [Before (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L154-L157)

```diff
-     function oT(TT, wT, NT) {
-       if (NT || 2 === arguments.length)
-         for (var dT, yT = 0, rT = wT.length; yT < rT; yT++) !dT && yT in wT || (dT || (dT = Array.prototype.slice.call(wT, 0, yT)), dT[yT] = wT[yT]);
-       return TT.concat(dT || Array.prototype.slice.call(wT))
+     function Ip(pp) {
+       const {
+         disabled: op,
+         hideWrapper: gp
+       } = pp, {
+         t: Zp
+       } = (0, Op.D)(), Tp = (pp.advancedMode ? Bp.map((op => [op, pp.callbacks[op]])) : zp.i.map((op => [op, pp.callbacks[op]]))).map((pp => {
+         let [gp, Zp] = pp;
+         return (0, ap.jsx)(lp, {
+           plugin: gp,
+           callbacks: Zp,
+           disabled: op
+         }, gp)
+       }));
+       return gp ? (0, ap.jsx)("div", {
+         className: "PluginsGrid",
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L244-L254` → after: `L146-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L146-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L146-L173) · [Before (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L244-L254)

```diff
-     function hT(TT, wT) {
-       var NT = function(TT) {
-         var wT = TT.name;
-         if (wT && -1 !== wT.lastIndexOf(".") && !TT.type) {
-           var NT = wT.split(".").pop().toLowerCase(),
-             dT = VT.get(NT);
-           dT && Object.defineProperty(TT, "type", {
-             value: dT,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
+     function lp(pp) {
+       let {
+         plugin: op,
+         callbacks: {
+           isEnabled: gp,
+           dF: Zp
+         },
+         disabled: zp
+       } = pp;
+       const {
+         t: Bp
+       } = (0, Op.D)(), Ip = gp();
+       return (0, ap.jsxs)(Dp.b, {
+         level: 2,
+         className: Tp()("PluginCard", {
+           PluginCardEnabled: Ip,
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L256-L268` → after: `L175-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L175-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L175-L188) · [Before (L256-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L256-L268)

```diff
-         }
-         return TT
-       }(TT);
-       if ("string" !== typeof NT.path) {
-         var dT = TT.webkitRelativePath;
-         Object.defineProperty(NT, "path", {
-           value: "string" === typeof wT ? wT : "string" === typeof dT && dT.length > 0 ? dT : TT.name,
-           writable: !1,
-           configurable: !1,
-           enumerable: !0
-         })
-       }
-       return NT
+         }), (0, ap.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, ap.jsx)("div", {
+             className: "PluginCardTitle",
+             children: Bp(bp[op])
+           }), (0, ap.jsx)("div", {
+             className: "PluginCardDescription",
+             children: Bp(jp[op])
+           })]
+         }), (0, ap.jsx)("span", {
+           className: "PluginCardToggleLabel",
+           children: Bp(Ip ? "general:on" : "general:off")
+         })]
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L270` → after: `L190-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L190-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L190-L217) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L270)

```diff
-     var mT = [".DS_Store", "Thumbs.db"];
+     const bp = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       jp = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L273` → after: `L220-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L220-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L220-L234) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L273)

```diff
-       return "object" === typeof TT && null !== TT
+       let {
+         textKey: op,
+         allowed: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, zp.D)();
+       return (0, Dp.jsxs)("li", {
+         className: Tp()("PolicyListItem", gp ? "Allowed" : "NotAllowed"),
+         children: [(0, Dp.jsx)(Op.e, {
+           name: gp ? "check" : "x"
+         }), (0, Dp.jsx)("span", {
+           children: Zp(op)
+         })]
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L277-L279` → after: `L238-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L238-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L238-L251) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L277-L279)

```diff
-       return AT(TT.target.files).map((function(TT) {
-         return hT(TT)
-       }))
+       let {
+         allowed: op,
+         notAllowed: gp
+       } = pp;
+       return (0, Dp.jsxs)("ul", {
+         className: "PolicyList",
+         children: [op.map((pp => (0, Dp.jsx)(ap, {
+           textKey: pp,
+           allowed: !0
+         }, pp))), gp.map((pp => (0, Dp.jsx)(ap, {
+           textKey: pp,
+           allowed: !1
+         }, pp)))]
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L283-L296` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L274-L276) · [Before (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L283-L296)

```diff
-       return xT(this, void 0, void 0, (function() {
-         return YT(this, (function(wT) {
-           switch (wT.label) {
-             case 0:
-               return [4, Promise.all(TT.map((function(TT) {
-                 return TT.getFile()
-               })))];
-             case 1:
-               return [2, wT.sent().map((function(TT) {
-                 return hT(TT)
-               }))]
-           }
-         }))
-       }))
+       return (0, Op.createPortal)((0, Cp.jsx)(lp.c, {
+         ...pp
+       }), document.body)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L299-L316` → after: `L281-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L281-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L281-L302) · [Before (L299-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L299-L316)

```diff
-     function RT(TT, wT) {
-       return xT(this, void 0, void 0, (function() {
-         var NT;
-         return YT(this, (function(dT) {
-           switch (dT.label) {
-             case 0:
-               return TT.items ? (NT = AT(TT.items).filter((function(TT) {
-                 return "file" === TT.kind
-               })), "drop" !== wT ? [2, NT] : [4, Promise.all(NT.map(DT))]) : [3, 2];
-             case 1:
-               return [2, ST(MT(dT.sent()))];
-             case 2:
-               return [2, ST(AT(TT.files).map((function(TT) {
-                 return hT(TT)
-               })))]
-           }
- ... (2 more removed lines; see GitHub link above)
+     function dp(pp) {
+       let {
+         onScrolledToEnd: op
+       } = pp;
+       const gp = (0, Zp.useRef)(null),
+         {
+           after: Tp
+         } = (0, jp.e)(gp, "y");
+       return (0, Zp.useEffect)((() => {
+         Tp || null === op || void 0 === op || op()
+       }), [Tp, op]), (0, Cp.jsx)("div", {
+         ref: gp,
+         className: zp()("PublishingPolicyRows", {
+           PublishingPolicyRowsMoreBelow: Tp
+         }),
+         tabIndex: 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L320-L322` → after: `L306-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L306-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L306-L350) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L320-L322)

```diff
-       return TT.filter((function(TT) {
-         return -1 === mT.indexOf(TT.name)
-       }))
+       let {
+         onAnswer: op
+       } = pp;
+       const [gp, Tp] = (0, Zp.useState)(!1), [zp, Op] = (0, Zp.useState)(!1), Dp = (0, Zp.useCallback)((() => {
+         Op(!0)
+       }), []);
+       return (0, Cp.jsx)(ip, {
+         close: () => {
+           op(!1)
+         },
+         disableExitButton: !0,
+         body: (0, Cp.jsxs)(lp.i, {
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           padStartsOn: "content",
+           confirm: {
+ ... (29 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L325-L331` → after: `L353-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L353-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L353-L376) · [Before (L325-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L325-L331)

```diff
-     function AT(TT) {
-       if (null === TT) return [];
-       for (var wT = [], NT = 0; NT < TT.length; NT++) {
-         var dT = TT[NT];
-         wT.push(dT)
-       }
-       return wT
+     function vp() {
+       const {
+         t: pp
+       } = (0, ap.D)(), [op, gp] = (0, Zp.useState)(!1);
+       return (0, Cp.jsxs)(Cp.Fragment, {
+         children: [(0, Cp.jsxs)(bp.Y, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             gp(!0)
+           },
+           children: [(0, Cp.jsx)(Ip.e, {
+             name: "shield-halved"
+           }), " ", pp("worldBuilder:publishingPolicy")]
+         }), op && (0, Cp.jsx)(ip, {
+           close: () => {
+             gp(!1)
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L335-L337` → after: `L407-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L407-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L407-L438) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L335-L337)

```diff
-       if ("function" !== typeof TT.webkitGetAsEntry) return uT(TT);
-       var wT = TT.webkitGetAsEntry();
-       return wT && wT.isDirectory ? kT(wT) : uT(TT)
+       let {
+         icon: op,
+         title: gp,
+         disabled: Zp,
+         children: Tp
+       } = pp;
+       return (0, vp.jsxs)(Vp.b, {
+         level: 3,
+         surface: "control",
+         className: jp()("ManageCard", {
+           ManageCardDisabled: Zp
+         }),
+         children: [(0, vp.jsxs)("div", {
+           className: "ManageCardHead",
+           children: [(0, vp.jsx)("div", {
+             className: "ManageCardIcon",
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L341-L343` → after: `L442-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L442-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L442-L456) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L341-L343)

```diff
-       return TT.reduce((function(TT, wT) {
-         return oT(oT([], GT(TT), !1), GT(Array.isArray(wT) ? MT(wT) : [wT]), !1)
-       }), [])
+       let {
+         label: op,
+         caption: gp,
+         children: Zp
+       } = pp;
+       return (0, vp.jsxs)("div", {
+         className: "ManageStackedField",
+         children: [(0, vp.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: op
+         }), Zp, gp && (0, vp.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: gp
+         })]
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L347-L350` → after: `L460-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L460-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L460-L483) · [Before (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L347-L350)

```diff
-       var wT = TT.getAsFile();
-       if (!wT) return Promise.reject("".concat(TT, " is not a File"));
-       var NT = hT(wT);
-       return Promise.resolve(NT)
+       let {
+         label: op,
+         caption: gp,
+         disabled: Zp,
+         children: Tp
+       } = pp;
+       return (0, vp.jsxs)("div", {
+         className: jp()("ManageField", {
+           ManageFieldDisabled: Zp
+         }),
+         children: [(0, vp.jsxs)("div", {
+           className: "ManageFieldText",
+           children: [(0, vp.jsx)("div", {
+             className: "ManageFieldLabel",
+             children: op
+           }), (0, vp.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L354-L356` → after: `L487-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L487-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L487-L730) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L354-L356)

```diff
-       return xT(this, void 0, void 0, (function() {
-         return YT(this, (function(wT) {
-           return [2, TT.isDirectory ? kT(TT) : XT(TT)]
+       var op, gp;
+       let {
+         schematicData: Zp,
+         updateSchematicData: Tp,
+         publishFormEnabled: zp,
+         formEnabled: Op
+       } = pp;
+       const {
+         t: ap
+       } = (0, Dp.D)(), Bp = !zp, Ip = {
+         tpRequests: {
+           isEnabled: () => !Zp.disableTpRequests,
+           dF: pp => Tp("disableTpRequests", !pp)
+         },
+         spawnProtection: {
+           isEnabled: () => !Zp.disableSpawnProtection,
+ ... (228 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L358` → after: `L732-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L732-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L732-L744) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L358)

```diff
-       }))
+       }(op);
+       if (0 === gp.naturalWidth || 0 === gp.naturalHeight) throw new tp(`Image has no size (${gp.naturalWidth}x${gp.naturalHeight})`);
+       if (gp.naturalHeight > gp.naturalWidth) throw new Ep;
+       const Zp = 1024 * ep,
+         {
+           dataUrl: Tp,
+           finalQuality: zp
+         } = Kp(gp, Zp);
+       if (Math.ceil(.75 * Tp.length) > Zp) throw new hp;
+       return {
+         base64Jpg: Tp,
+         heavilyCompressed: zp < fp
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L362-L386` → after: `L748-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L748-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L748-L795) · [Before (L362-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L362-L386)

```diff
-       var wT = TT.createReader();
-       return new Promise((function(TT, NT) {
-         var dT = [];
-         ! function yT() {
-           var rT = this;
-           wT.readEntries((function(wT) {
-             return xT(rT, void 0, void 0, (function() {
-               var rT, xT, GT;
-               return YT(this, (function(YT) {
-                 switch (YT.label) {
-                   case 0:
-                     if (wT.length) return [3, 5];
-                     YT.label = 1;
-                   case 1:
-                     return YT.trys.push([1, 3, , 4]), [4, Promise.all(dT)];
-                   case 2:
- ... (9 more removed lines; see GitHub link above)
+       var op;
+       let {
+         schematicId: gp,
+         hasReadUploadPolicy: Tp,
+         onPolicyValidationError: ap,
+         onThumbnailReady: Bp
+       } = pp;
+       const {
+         t: bp
+       } = (0, Dp.D)(), [qp, Cp] = (0, Zp.useState)(null), [ip, Up] = (0, Zp.useState)(""), [rp, dp] = (0, Zp.useState)(""), [Vp, Sp] = (0, Zp.useState)(!0), [Rp, Fp] = (0, Zp.useState)(!1), Ap = (0, Zp.useRef)(!1), [yp, sp] = (0, Zp.useState)(null), [Jp, Lp] = (0, Zp.useState)(!1 … [truncated]
+         getRootProps: cp,
+         getInputProps: Gp,
+         isDragActive: Yp
+       } = (0, np.d)({
+         accept: {
+           "image/*": xp
+ ... (32 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L388-L390` → after: `L797-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L797-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L797-L876) · [Before (L388-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L388-L390)

```diff
-               }))
-             }))
-           }), (function(TT) {
+               }
+               return {
+                 key: "thumbnail:failedToUploadImage",
+                 reportCode: "thumbnail_process"
+               }
+             }(Zp, op);
+             null !== pp.reportCode && (0, wp.reportClientError)("uncaught", Zp, pp.reportCode), sp(bp(pp.key, pp.params))
+           }
+         },
+         useFsAccessApi: !1
+       }), ep = ip.length <= 30 ? ip : `${ip.slice(0,27)}...`, fp = null !== (op = null === qp || void 0 === qp ? void 0 : qp.base64Jpg) && void 0 !== op ? op : null, Kp = rp.trim(), po = Kp.length >= lp.g && Kp.length <= lp.d, oo = kp && !qp && !yp, go = kp && !po;
+       return (0, vp.jsxs)("div", {
+         className: "ThumbnailUploadContainer",
+         children: [(0, vp.jsxs)("div", {
+           ...cp({
+             className: jp()("ThumbnailUploadDropzone", {
+ ... (64 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L392-L394` → after: `L878-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L878-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L878-L936) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L392-L394)

```diff
-           }))
-         }()
-       }))
+           },
+           maxLength: lp.d
+         }), go && (0, vp.jsx)("div", {
+           className: "ThumbnailUploadError",
+           children: bp("thumbnail:nameRequired", {
+             min: lp.g,
+             max: lp.d
+           })
+         }), (0, vp.jsxs)("label", {
+           className: "ThumbnailUploadCheckbox",
+           children: [(0, vp.jsx)(Xp.d, {
+             checked: Vp,
+             onChange: pp => {
+               Sp(pp.target.checked)
+             }
+           }), bp("thumbnail:setAsThumbnailOnceApproved")]
+ ... (43 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L398-L409` → after: `L941-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L941-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L941-L1054) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L398-L409)

```diff
-       return xT(this, void 0, void 0, (function() {
-         return YT(this, (function(wT) {
-           return [2, new Promise((function(wT, NT) {
-             TT.file((function(NT) {
-               var dT = hT(NT, TT.fullPath);
-               wT(dT)
-             }), (function(TT) {
-               NT(TT)
-             }))
-           }))]
-         }))
-       }))
+       let {
+         schematicId: op,
+         ownedThumbnailCount: gp,
+         onClose: Tp,
+         onThumbnailReady: zp
+       } = pp;
+       const {
+         t: Op
+       } = (0, Dp.D)(), {
+         userContext: Bp
+       } = (0, kp.d)(), [bp, qp] = (0, Zp.useState)(!1), [Cp, ip] = (0, Zp.useState)(!1), [Up, rp] = (0, Zp.useState)(!1), dp = (0, Zp.useRef)(), {
+         loading: Vp,
+         eligibility: Sp
+       } = (0, Wp.e)(), Rp = (0, Wp.f)();
+       (0, Zp.useEffect)((() => () => {
+         clearTimeout(dp.current)
+ ... (98 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L414-L420` → after: `L1058-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1058-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1058-L1098) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L414-L420)

```diff
-       return function(TT) {
-         if (Array.isArray(TT)) return iT(TT)
-       }(TT) || function(TT) {
-         if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
-       }(TT) || ET(TT) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       let {
+         imageUrl: op,
+         thumbnailName: gp,
+         onClose: Zp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, Dp.D)();
+       return (0, vp.jsxs)("div", {
+         className: "ThumbnailDeleteConfirm",
+         children: [(0, vp.jsx)(Gp.b, {
+           children: Tp("thumbnail:deleteThumbnail")
+         }), (0, vp.jsxs)(Vp.b, {
+           level: 3,
+           className: "ThumbnailDeleteConfirmImageContainer",
+           children: [null !== op && (0, vp.jsx)("img", {
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L423-L431` → after: `L1140-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1140-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1140-L1162) · [Before (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L423-L431)

```diff
-     function bT(TT, wT) {
-       var NT = Object.keys(TT);
-       if (Object.getOwnPropertySymbols) {
-         var dT = Object.getOwnPropertySymbols(TT);
-         wT && (dT = dT.filter((function(wT) {
-           return Object.getOwnPropertyDescriptor(TT, wT).enumerable
-         }))), NT.push.apply(NT, dT)
-       }
-       return NT
+     function Do(pp) {
+       let {
+         rejectedThumbnails: op,
+         isAcknowledging: gp,
+         onAcknowledge: Zp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, Dp.D)();
+       return (0, vp.jsxs)("div", {
+         className: "ManageWarningBanner ThumbnailRejectionNotice",
+         children: [(0, vp.jsx)("div", {
+           className: "ThumbnailRejectionNoticeTitle",
+           children: Tp("thumbnail:rejectedByModerators")
+         }), op.map((pp => (0, vp.jsx)(ao, {
+           rejected: pp
+ ... (7 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L435-L443` → after: `L1166-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1166-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1166-L1213) · [Before (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L435-L443)

```diff
-       for (var wT = 1; wT < arguments.length; wT++) {
-         var NT = null != arguments[wT] ? arguments[wT] : {};
-         wT % 2 ? bT(Object(NT), !0).forEach((function(wT) {
-           eT(TT, wT, NT[wT])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : bT(Object(NT)).forEach((function(wT) {
-           Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
-         }))
-       }
-       return TT
+       var op;
+       let {
+         rejected: {
+           thumbnail: gp,
+           rejection: Zp
+         }
+       } = pp;
+       const {
+         t: Tp
+       } = (0, Dp.D)(), zp = null !== (op = (0, To.b)(Oo, Zp.policyId)) && void 0 !== op ? op : Oo["custom-game-bad-thumbnail"], Op = new Date(Zp.at).toLocaleDateString();
+       return (0, vp.jsxs)("div", {
+         className: "RejectedThumbnail",
+         children: [(0, vp.jsxs)("div", {
+           className: "RejectedThumbnailImage",
+           children: [null !== gp.preview && (0, vp.jsx)("img", {
+             src: gp.preview,
+ ... (32 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L446-L452` → after: `L1217-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1217-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1217-L1218) · [Before (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L446-L452)

```diff
-     function eT(TT, wT, NT) {
-       return wT in TT ? Object.defineProperty(TT, wT, {
-         value: NT,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : TT[wT] = NT, TT
+     function Io(pp) {
+       return null !== pp.preview ? pp.preview : pp.approved ? `${Bo.clientSideServerUrls.s3Url}/${(0,sp.e)(pp.id)}` : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L455-L478` → after: `L1221-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1221-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1221-L1226) · [Before (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L455-L478)

```diff
-     function LT(TT, wT) {
-       return function(TT) {
-         if (Array.isArray(TT)) return TT
-       }(TT) || function(TT, wT) {
-         var NT = null == TT ? null : "undefined" !== typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
-         if (null == NT) return;
-         var dT, yT, rT = [],
-           xT = !0,
-           YT = !1;
-         try {
-           for (NT = NT.call(TT); !(xT = (dT = NT.next()).done) && (rT.push(dT.value), !wT || rT.length !== wT); xT = !0);
-         } catch (GT) {
-           YT = !0, yT = GT
-         } finally {
-           try {
-             xT || null == NT.return || NT.return()
- ... (8 more removed lines; see GitHub link above)
+     function bo(pp) {
+       return null !== pp.pendingKey ? {
+         pendingKey: pp.pendingKey
+       } : {
+         thumbnailId: pp.id
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L481-L485` → after: `L1229-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1229-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1229-L1276) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L481-L485)

```diff
-     function ET(TT, wT) {
-       if (TT) {
-         if ("string" === typeof TT) return iT(TT, wT);
-         var NT = Object.prototype.toString.call(TT).slice(8, -1);
-         return "Object" === NT && TT.constructor && (NT = TT.constructor.name), "Map" === NT || "Set" === NT ? Array.from(TT) : "Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT) ? iT(TT, wT) : void 0
+     function jo(pp) {
+       var op, gp;
+       let {
+         schematicData: Op,
+         updateSchematicData: Bp,
+         publishFormEnabled: lp,
+         onClose: bp
+       } = pp;
+       const {
+         t: qp
+       } = (0, Dp.D)(), {
+         userContext: Cp,
+         isUserContextUpdating: ip
+       } = (0, kp.d)(), Up = (0, Lp.d)(), [rp, dp] = (0, Zp.useState)([]), [Sp, Rp] = (0, Zp.useState)([]), [Fp, Ap] = (0, Zp.useState)(!0), [yp, sp] = (0, Zp.useState)(!1), [np, Xp] = (0, Zp.useState)(null !== (op = Op.customThumbnailId) && void 0 !== op ? op : null), [mp, Wp] =  … [truncated]
+ 
+       function xp(pp, op) {
+ ... (32 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L489-L521` → after: `L1279-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1279-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1279-L1296) · [Before (L489-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L489-L521)

```diff
-     function iT(TT, wT) {
-       (null == wT || wT > TT.length) && (wT = TT.length);
-       for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
-       return dT
-     }
-     var cT = "file-invalid-type",
-       KT = "file-too-large",
-       jT = "file-too-small",
-       PT = "too-many-files",
-       qT = function(TT) {
-         TT = Array.isArray(TT) && 1 === TT.length ? TT[0] : TT;
-         var wT = Array.isArray(TT) ? "one of ".concat(TT.join(", ")) : TT;
-         return {
-           code: cT,
-           message: "File type must be ".concat(wT)
-         }
- ... (17 more removed lines; see GitHub link above)
+       function hp() {
+         Gp.current = Date.now(), Pp.current = null;
+         const pp = wp.current;
+         wp.current = null, xp({
+           text: qp("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), Jp.d.setSchematicThumbnail(Cp, Op.schematicId, pp).then((() => {
+           Up.current && (xp({
+             text: qp("thumbnail:thumbnailUpdated"),
+             type: "success"
+           }, !0), cp.current = pp, Bp("customThumbnailId", pp), Bp("customThumbnailBlurhash", void 0), Bp("customThumbnailVariants", void 0))
+         })).catch((pp => {
+           Up.current && (xp({
+             text: pp.errorMessageForUser ? qp(pp.errorMessageForUser, pp.errorMessageTranslationParams) : qp("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), Xp(cp.current))
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L523-L525` → after: `L1298-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1298-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1298-L1460) · [Before (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L523-L525)

```diff
-     function pT(TT, wT) {
-       var NT = "application/x-moz-file" === TT.type || (0, UT.e)(TT, wT);
-       return [NT, NT ? null : qT(wT)]
+       function tp(pp) {
+         Xp(pp), wp.current = pp;
+         const op = Date.now() - Gp.current;
+         op >= 1e3 ? hp() : (xp({
+           text: qp("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), Pp.current || (Pp.current = setTimeout((() => {
+           hp()
+         }), 1e3 - op)))
+       }
+       return (0, Zp.useEffect)((() => {
+         !1 === ip && Qp()
+       }), [ip, Qp]), (0, vp.jsxs)("div", {
+         className: "BloxdForm ThumbnailSection",
+         children: [(0, vp.jsxs)("div", {
+           className: "SectionTitle",
+ ... (147 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L528-L536` → after: `L1467-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1467-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1467-L1524) · [Before (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L528-L536)

```diff
-     function nT(TT, wT, NT) {
-       if (vT(TT.size))
-         if (vT(wT) && vT(NT)) {
-           if (TT.size > NT) return [!1, zT(NT)];
-           if (TT.size < wT) return [!1, sT(wT)]
-         } else {
-           if (vT(wT) && TT.size < wT) return [!1, sT(wT)];
-           if (vT(NT) && TT.size > NT) return [!1, zT(NT)]
-         } return [!0, null]
+     function ro(pp) {
+       let {
+         schematicData: op,
+         setTexturePack: gp,
+         initializeTexturePack: Tp,
+         publishFormEnabled: zp
+       } = pp;
+       const {
+         t: Op
+       } = (0, Dp.D)(), [ap, Bp] = (0, Zp.useState)(null), [Ip, lp] = (0, Zp.useState)(null), [bp, qp] = (0, Zp.useState)(!1), Cp = (0, Lp.d)(), ip = zp && !bp, Up = op.customTexturePackKey;
+ 
+       function rp(pp) {
+         var op;
+         Bp(pp.metaData.id), lp(null !== (op = pp.metaData.fromFolderName) && void 0 !== op ? op : null), (pp.metaData.id !== qo.o.CUSTOM || pp.metaData.fromFolderName) && gp(pp)
+       }
+       return (0, Zp.useEffect)((() => {
+ ... (42 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L540` → after: `L1529-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1529-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1529-L1569) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L540)

```diff
-       return void 0 !== TT && null !== TT
+       var op;
+       let {
+         gameCategory: gp,
+         setGameCategory: Zp,
+         disabled: Tp
+       } = pp;
+       const Op = null !== (op = (0, qp.jb)(gp)) && void 0 !== op ? op : "other";
+       return (0, vp.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, vp.jsx)(Up.i, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: Tp,
+           children: (0, vp.jsx)(rp.d, {
+             options: qp.Y.map((pp => ({
+               value: pp,
+ ... (25 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L544` → after: `L1574-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1574-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1574-L1639) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L544)

```diff
-       return "function" === typeof TT.isPropagationStopped ? TT.isPropagationStopped() : "undefined" !== typeof TT.cancelBubble && TT.cancelBubble
+       let {
+         editor: op,
+         onClose: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Dp.D)(), {
+         schematicData: Tp,
+         updateSchematicData: zp,
+         publishFormEnabled: ap,
+         formEnabled: Bp
+       } = op;
+       return (0, vp.jsxs)(vp.Fragment, {
+         children: [(0, vp.jsxs)(Sp, {
+           icon: "pen-to-square",
+           title: Zp("worldBuilder:basicsSection"),
+ ... (50 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L548-L550` → after: `L1643-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1643-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1643-L1681) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L548-L550)

```diff
-       return TT.dataTransfer ? Array.prototype.some.call(TT.dataTransfer.types, (function(TT) {
-         return "Files" === TT || "application/x-moz-file" === TT
-       })) : !!TT.target && !!TT.target.files
+       let {
+         editor: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Dp.D)(), {
+         schematicData: Zp,
+         formEnabled: Tp,
+         hasUnsavedChanges: Op,
+         publishSuspendedUntil: lp
+       } = op, bp = (0, Wp.g)(), jp = !0 === Zp.gamePublished ? lp : null, qp = Tp && Op && null === jp;
+       return (0, vp.jsxs)("footer", {
+         className: "SchematicPageFooter",
+         children: [null !== jp && (0, vp.jsx)("div", {
+           className: "SchematicPageFooterNotice",
+           children: bp(jp)
+ ... (23 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L554-L555` → after: `L1685-L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1685-L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1685-L1694) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L554-L555)

```diff
-       TT.preventDefault()
-     }
+       let {
+         schematic: op,
+         onSchematicUpdate: gp,
+         onClose: Tp,
+         inSourceWorld: Op,
+         presetGameCategory: ap
+       } = pp;
+       const {
+         t: Bp
+       } = (0, Dp.D)();
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L557-L563` → after: `L1696-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1696-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1696-L1697) · [Before (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L557-L563)

```diff
-     function ZT() {
-       for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
-       return function(TT) {
-         for (var NT = arguments.length, dT = new Array(NT > 1 ? NT - 1 : 0), yT = 1; yT < NT; yT++) dT[yT - 1] = arguments[yT];
-         return wT.some((function(wT) {
-           return !JT(TT) && wT && wT.apply(void 0, [TT].concat(dT)), JT(TT)
-         }))
+       function Ip() {
+         null === Tp || void 0 === Tp || Tp()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L568` → after: `L1731-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1731-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1731-L1749) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L568)

```diff
-       return "audio/*" === TT || "video/*" === TT || "image/*" === TT || "text/*" === TT || /\w+\/[-+.\w]+/g.test(TT)
+       let {
+         schematic: op,
+         onSchematicUpdate: gp,
+         onClose: Zp,
+         inSourceWorld: zp,
+         presetGameCategory: Op
+       } = pp;
+       Tp.NotificationProvider.showCustomPopup({
+         body: pp => (0, vp.jsx)(Ao, {
+           schematic: op,
+           onSchematicUpdate: gp,
+           onClose: pp,
+           inSourceWorld: zp,
+           presetGameCategory: Op
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L572` → after: `L1771-L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1771-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1771-L1851) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(TT)
+       let {
+         editor: op,
+         className: gp,
+         publishRefusal: zp = null
+       } = pp;
+       const {
+         t: ip
+       } = (0, Dp.D)(), {
+         schematicData: Up,
+         formEnabled: rp,
+         publishFormEnabled: dp,
+         publishSuspendedUntil: Vp
+       } = op, vp = !rp || !dp, Sp = (0, qp.g)(), [Rp, Fp] = (0, Zp.useState)(!1), Ap = () => {
+         Fp(!1)
+       };
+       return (0, Cp.jsxs)("div", {
+ ... (65 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L574-L586` → after: `L1853-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1853-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1853-L1867) · [Before (L574-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L574-L586)

```diff
-     var QT = ["children"],
-       HT = ["open"],
-       Tw = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       ww = ["refKey", "onChange", "onClick"];
- 
-     function Nw(TT) {
-       return function(TT) {
-         if (Array.isArray(TT)) return rw(TT)
-       }(TT) || function(TT) {
-         if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
-       }(TT) || yw(TT) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+   },
+   7621: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op,
+       d: () => zp
+     });
+     var Zp = gp(1531),
+       Tp = gp(2011);
+     async function zp(pp, op) {
+       try {
+         return await Tp.d.getGame(pp, op, !0)
+       } catch (gp) {
+         if ((0, Tp.f)(gp)) throw gp;
+         return console.error("Failed to get game, asking again", gp), await Tp.d.getGame(pp, op, !0)
+       }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L589-L606` → after: `L1891-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1891-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1891-L1916) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L589-L606)

```diff
-     function dw(TT, wT) {
-       return function(TT) {
-         if (Array.isArray(TT)) return TT
-       }(TT) || function(TT, wT) {
-         var NT = null == TT ? null : "undefined" !== typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
-         if (null == NT) return;
-         var dT, yT, rT = [],
-           xT = !0,
-           YT = !1;
-         try {
-           for (NT = NT.call(TT); !(xT = (dT = NT.next()).done) && (rT.push(dT.value), !wT || rT.length !== wT); xT = !0);
-         } catch (GT) {
-           YT = !0, yT = GT
-         } finally {
-           try {
-             xT || null == NT.return || NT.return()
- ... (2 more removed lines; see GitHub link above)
+     function Dp() {
+       let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: op
+       } = (0, Op.d)(), [gp, zp] = (0, Zp.useState)((() => ({
+         loading: pp && op.isLoggedIn(),
+         eligibility: null
+       })));
+       if ((0, Zp.useEffect)((() => {
+           if (!pp || !op.isLoggedIn()) return void zp({
+             loading: !1,
+             eligibility: null
+           });
+           let gp = !1;
+           return Tp.d.getCreatorEligibility(op).then((pp => {
+             gp || zp({
+ ... (10 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L609-L612` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1930) · [Before (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L609-L612)

```diff
-         return rT
-       }(TT, wT) || yw(TT, wT) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L615-L620` → after: `L1933-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1933-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1933-L1943) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L615-L620)

```diff
-     function yw(TT, wT) {
-       if (TT) {
-         if ("string" === typeof TT) return rw(TT, wT);
-         var NT = Object.prototype.toString.call(TT).slice(8, -1);
-         return "Object" === NT && TT.constructor && (NT = TT.constructor.name), "Map" === NT || "Set" === NT ? Array.from(TT) : "Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT) ? rw(TT, wT) : void 0
-       }
+     function ap() {
+       const {
+         t: pp,
+         selectedLanguage: op
+       } = (0, zp.D)();
+       return (gp, Zp) => pp(gp, {
+         date: (0, zp.f)(op.code, gp, Zp, {
+           dateStyle: "medium",
+           timeStyle: "short"
+         })
+       })
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L623-L626` → after: `L1946-L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1946-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1946-L1960) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L623-L626)

```diff
-     function rw(TT, wT) {
-       (null == wT || wT > TT.length) && (wT = TT.length);
-       for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
-       return dT
+     function Bp() {
+       const {
+         t: pp,
+         selectedLanguage: op
+       } = (0, zp.D)();
+       return gp => {
+         const Zp = "worldBuilder:publishSuspended";
+         return pp(Zp, {
+           date: (0, zp.f)(op.code, Zp, gp, {
+             dateStyle: "medium",
+             timeStyle: "short",
+             timeZone: "UTC"
+           })
+         })
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L630-L635` → after: `L1984-L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1984-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L1984-L2005) · [Before (L630-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L630-L635)

```diff
-       var NT = Object.keys(TT);
-       if (Object.getOwnPropertySymbols) {
-         var dT = Object.getOwnPropertySymbols(TT);
-         wT && (dT = dT.filter((function(wT) {
-           return Object.getOwnPropertyDescriptor(TT, wT).enumerable
-         }))), NT.push.apply(NT, dT)
+       return {
+         schematicId: pp.schematicId,
+         name: pp.name,
+         description: pp.description,
+         gamePublished: op,
+         gameCategory: pp.gameCategory,
+         defaultGamemode: pp.defaultGamemode,
+         voidDeathHeight: pp.voidDeathHeight,
+         disableKeepInventory: pp.disableKeepInventory,
+         disableTpRequests: pp.disableTpRequests,
+         disableLobbySpawn: pp.disableLobbySpawn,
+         disableMobs: pp.disableMobs,
+         disableSpawnProtection: pp.disableSpawnProtection,
+         disableFallDamage: pp.disableFallDamage,
+         worldBorder: pp.worldBorder,
+         hideLobbyCode: pp.hideLobbyCode,
+ ... (6 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L641-L650` → after: `L2010-L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L2010-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L2010-L2022) · [Before (L641-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L641-L650)

```diff
-       for (var wT = 1; wT < arguments.length; wT++) {
-         var NT = null != arguments[wT] ? arguments[wT] : {};
-         wT % 2 ? xw(Object(NT), !0).forEach((function(wT) {
-           Gw(TT, wT, NT[wT])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : xw(Object(NT)).forEach((function(wT) {
-           Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
-         }))
-       }
-       return TT
-     }
+       var op, gp;
+       let {
+         onNavigateAway: dp,
+         inSourceWorld: Vp = !1,
+         canManage: vp = !0,
+         presetGameCategory: Sp = null
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: Rp
+       } = (0, Cp.d)(), Fp = (0, ip.useNavigatePreserveSearch)(), [Ap, yp] = (0, Zp.useState)({
+         ...pp,
+         gameCategory: null !== Sp && void 0 !== Sp ? Sp : pp.gameCategory
+       }), [sp, Jp] = (0, Zp.useState)("Enter"), [Lp, kp] = (0, Zp.useState)(void 0), [Mp, np] = (0, Zp.useState)(!1), Xp = (0, Zp.useRef)(rp(pp, pp.gamePublished)), mp = (0, Zp.useRef)(void 0), Wp = "Enter" === sp, cp = null !== (op = null === (gp = (0, Up.e)(vp).eligibility) ||  … [truncated]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L652-L659` → after: `L2024-L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L2024-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L2024-L2032) · [Before (L652-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L652-L659)

```diff
-     function Gw(TT, wT, NT) {
-       return wT in TT ? Object.defineProperty(TT, wT, {
-         value: NT,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : TT[wT] = NT, TT
-     }
+       function Pp(pp, op) {
+         yp((gp => ({
+           ...gp,
+           [pp]: op
+         })))
+       }
+       const Hp = (0, Zp.useCallback)((pp => {
+         mp.current = pp, kp(pp)
+       }), []);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L661-L672` → after: `L2034-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L2034-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L2034-L2035) · [Before (L661-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L661-L672)

```diff
-     function ow(TT, wT) {
-       if (null == TT) return {};
-       var NT, dT, yT = function(TT, wT) {
-         if (null == TT) return {};
-         var NT, dT, yT = {},
-           rT = Object.keys(TT);
-         for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || (yT[NT] = TT[NT]);
-         return yT
-       }(TT, wT);
-       if (Object.getOwnPropertySymbols) {
-         var rT = Object.getOwnPropertySymbols(TT);
-         for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
+       function Yp() {
+         return (0, ap.y)((0, zp.B)(Ap.schematicId), Ap)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L753-L889` → after: `L2038-L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L2038-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L2038-L2087) · [Before (L753-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L753-L889)

```diff
-     function Ww() {
-       var TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         wT = Yw(Yw({}, hw), TT),
-         NT = wT.accept,
-         yT = wT.disabled,
-         rT = wT.getFilesFromEvent,
-         xT = wT.maxSize,
-         YT = wT.minSize,
-         GT = wT.multiple,
-         oT = wT.maxFiles,
-         VT = wT.onDragEnter,
-         hT = wT.onDragLeave,
-         mT = wT.onDragOver,
-         WT = wT.onDrop,
-         BT = wT.onDropAccepted,
-         FT = wT.onDropRejected,
- ... (121 more removed lines; see GitHub link above)
+       function xp(pp, op) {
+         Jp("Loading");
+         const gp = rp(Ap, pp),
+           Zp = Lp !== mp.current ? Lp : void 0;
+         lp.d.updateSchematic(Rp, gp, Zp, op).then((op => {
+           let {
+             customTexturePackKey: Zp
+           } = op;
+           Jp("Success"), Pp("customTexturePackKey", Zp), Xp.current = gp, mp.current = void 0, kp(void 0), !pp || Ap.gamePublished || dp || qp.i.showGamePublished(Ap.name, Yp()), setTimeout((() => {
+             Pp("gamePublished", pp), Jp("Enter")
+           }), 1e3)
+         })).catch((pp => {
+           if (pp instanceof Op.b && pp.errorMessageForUser === Dp.I && void 0 === op) return Jp("Enter"), void np(!0);
+           var gp;
+           (console.error("Failed to save schematic:", pp), Jp("Error"), pp instanceof Op.b && pp.errorMessageForUser) && jp.NotificationProvider.showAlertPopup({
+             title: "worldBuilder:changesNotSaved",
+ ... (34 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1006-L1007` → after: `L2090-L2092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L2090-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L2090-L2092) · [Before (L1006-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L1006-L1007)

```diff
-         bw = function(TT) {
-           return fT ? null : lw(TT)
+         askingPublishingPolicy: Mp,
+         answerPublishingPolicy: function(pp) {
+           np(!1), pp && xp(!0, Dp.M)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1009-L1013` → after: `L2094-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L2094-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L2094-L2103) · [Before (L1009-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L1009-L1013)

```diff
-         gw = function(TT) {
-           return kT ? null : lw(TT)
-         },
-         ew = function(TT) {
-           XT && TT.stopPropagation()
+         editSourceWorld: function() {
+           Jp("Loading"), bp.e.getSourceWorld(Ap.schematicId).then((pp => {
+             Ip.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, Bp.j)("other"), Fp((0, Tp.c)("classic", pp)), null === dp || void 0 === dp || dp()
+           })).catch((pp => {
+             console.error("Failed to get source world:", pp), Jp("Error"), setTimeout((() => {
+               Jp("Enter")
+             }), 1e3)
+           }))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1015-L1111` → after: `L2105-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L2105-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L2105-L2109) · [Before (L1015-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L1015-L1111)

```diff
-         Lw = (0, dT.useMemo)((function() {
-           return function() {
-             var TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-               wT = TT.refKey,
-               NT = void 0 === wT ? "ref" : wT,
-               dT = TT.role,
-               rT = TT.onKeyDown,
-               xT = TT.onFocus,
-               YT = TT.onBlur,
-               GT = TT.onClick,
-               oT = TT.onDragEnter,
-               VT = TT.onDragOver,
-               hT = TT.onDragLeave,
-               mT = TT.onDrop,
-               WT = ow(TT, Tw);
-             return Yw(Yw(Gw({
- ... (81 more removed lines; see GitHub link above)
+         playGame: function() {
+           Ip.gameBridge.send("leaveGame", {
+             reloadPath: "/"
+           }), Fp(Yp()), null === dp || void 0 === dp || dp()
+         }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1114-L1116` → after: `L2112-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L2112-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/142.js#L2112-L2113) · [Before (L1114-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/142.js#L1114-L1116)

```diff
- 
-     function Fw() {}
-   }
+   },
+   7569: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L5-L19633` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L4) · [Before (L5-L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L5-L19633)

```diff
-   8580: function(TT, wT, NT) {
-     var dT;
-     ! function() {
-       var yT, rT = 1e9,
-         xT = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         YT = !0,
-         GT = "[DecimalError] ",
-         oT = GT + "Invalid argument: ",
-         VT = GT + "Exponent out of range: ",
-         hT = Math.floor,
- ... (19613 more removed lines; see GitHub link above)
+   37613: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19635-L19644` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L6) · [Before (L19635-L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19635-L19644)

```diff
-       A: () => eT,
-       e: () => cT,
-       g: () => bT,
-       j: () => gT,
-       k: () => kT,
-       m: () => qT,
-       p: () => iT,
-       s: () => KT,
-       v: () => zT,
-       z: () => PT
+       c: () => ap
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19646-L19648` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L8) · [Before (L19646-L19648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19646-L19648)

```diff
-     var dT = NT(7627),
-       yT = NT.n(dT),
-       rT = NT(7834),
+     var Zp = gp(1396),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19650-L19680` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L10-L12) · [Before (L19650-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19650-L19680)

```diff
-       YT = NT(7611),
-       GT = NT.n(YT),
-       oT = NT(7698),
-       VT = NT.n(oT),
-       hT = NT(7522),
-       mT = NT.n(hT),
-       WT = NT(78),
-       BT = NT(7856),
-       FT = NT(7602),
-       RT = NT(7867),
-       ST = NT(7871),
-       AT = ["children"],
-       DT = ["children"];
- 
-     function MT(TT, wT) {
-       if (null == TT) return {};
- ... (15 more removed lines; see GitHub link above)
+       zp = gp(64),
+       Op = gp(6706),
+       Dp = gp(1620);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19683-L19687` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L15-L29) · [Before (L19683-L19687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19683-L19687)

```diff
-       return uT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
-         return typeof TT
-       } : function(TT) {
-         return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
-       }, uT(TT)
+       let {
+         locked: op,
+         children: gp
+       } = pp;
+       const Zp = (0, zp.useRef)(null),
+         ap = (0, Op.e)(Zp, "y");
+       return (0, Dp.jsx)("div", {
+         ref: Zp,
+         className: Tp()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: ap.before,
+           CreateCustomLobbyBodyMoreBelow: ap.after
+         }),
+         "data-pad-ignore": op || void 0,
+         children: gp
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19689-L19715` → after: `L31-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L31-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L31-L54) · [Before (L19689-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19689-L19715)

```diff
-     var fT = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
-         touchend: "onTouchEnd",
-         touchmove: "onTouchMove",
-         touchstart: "onTouchStart",
-         contextmenu: "onContextMenu",
-         dblclick: "onDoubleClick"
-       },
- ... (11 more removed lines; see GitHub link above)
+   },
+   41164: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       showFirstWorldSetupV2Popup: () => ip
+     });
+     gp(7569), gp(37600);
+     var Zp = gp(6752),
+       Tp = gp(64),
+       zp = gp(3033),
+       Op = gp(1521),
+       Dp = gp(1840),
+       ap = gp(37613),
+       Bp = gp(7574),
+       Ip = gp(1954),
+       lp = gp(1655),
+       bp = gp(2958),
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19717-L19783` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L56-L64) · [Before (L19717-L19783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19717-L19783)

```diff
- 
-     function bT(TT, wT) {
-       var NT = [],
-         dT = [];
-       return dT = Array.isArray(wT) ? wT.map((function(TT) {
-         return kT(TT)
-       })) : [kT(wT)], lT(TT).forEach((function(TT) {
-         var wT = yT()(TT, "type.displayName") || yT()(TT, "type.name"); - 1 !== dT.indexOf(wT) && NT.push(TT)
-       })), NT
-     }
- 
-     function gT(TT, wT) {
-       var NT = bT(TT, wT);
-       return NT && NT[0]
-     }
-     var eT = function(TT) {
- ... (51 more removed lines; see GitHub link above)
+       Dp.NotificationProvider.showCustomPopup({
+         body: gp => (0, Cp.jsx)(Up, {
+           flow: op,
+           close: gp,
+           ...pp
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         onClose: () => {
+           op.closed = !0, op.requested || (0, qp.q)("none")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19785-L19848` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L66) · [Before (L19785-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19785-L19848)

```diff
-         return !1
-       },
-       PT = function(TT, wT) {
-         var NT = [],
-           dT = {};
-         return lT(TT).forEach((function(TT, yT) {
-           if (ET(TT)) NT.push(TT);
-           else if (TT) {
-             var rT = kT(TT.type),
-               xT = wT[rT] || {},
-               YT = xT.handler,
-               GT = xT.once;
-             if (YT && (!GT || !dT[rT])) {
-               var oT = YT(TT, rT, yT);
-               NT.push(oT), dT[rT] = !0
-             }
- ... (48 more removed lines; see GitHub link above)
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19852-L19917` → after: `L70-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L70-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L70-L96) · [Before (L19852-L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19852-L19917)

```diff
-       for (var wT = 1; wT < arguments.length; wT++) {
-         var NT = null != arguments[wT] ? arguments[wT] : {};
-         wT % 2 ? YT(Object(NT), !0).forEach((function(wT) {
-           oT(TT, wT, NT[wT])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : YT(Object(NT)).forEach((function(wT) {
-           Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
-         }))
-       }
-       return TT
-     }
- 
-     function oT(TT, wT, NT) {
-       return (wT = function(TT) {
-         var wT = function(TT, wT) {
-           if ("object" != xT(TT) || !TT) return TT;
-           var NT = TT[Symbol.toPrimitive];
- ... (50 more removed lines; see GitHub link above)
+       let {
+         flow: op,
+         close: gp,
+         onCreating: Dp,
+         onCreated: ip,
+         onFailedClosed: Up,
+         join: rp
+       } = pp;
+       const {
+         t: dp
+       } = (0, Op.D)(), [Vp, vp] = (0, Tp.useState)(Zp.w), [Sp, Rp] = (0, Tp.useState)(!1), [Fp, Ap] = (0, Tp.useState)(""), yp = (0, bp.d)();
+       (0, Tp.useEffect)((() => {
+         (0, qp.B)()
+       }), []);
+       const sp = pp => ({
+         isEnabled: () => Vp.plugins[pp],
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19919-L19921` → after: `L98-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L98-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L98-L163) · [Before (L19919-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19919-L19921)

```diff
-       })), GT(GT(GT({}, mT), dT.e.getWithHeight(oT, xT)), {}, {
-         payload: VT,
-         item: oT
+       });
+       return (0, Cp.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, Cp.jsx)(lp.b, {
+           children: dp("homePage:myWorld")
+         }), (0, Cp.jsx)(ap.c, {
+           locked: Sp,
+           children: (0, Cp.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, Cp.jsx)(jp.e, {
+               value: Vp.defaultGamemode,
+               onChange: pp => {
+                 (0, Zp.y)(pp) && pp !== Vp.defaultGamemode && ((0, qp.u)({
+                   defaultGamemode: pp
+                 }), vp({
+                   ...Vp,
+ ... (50 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19925` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L167) · [Before (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19925)

```diff
-   8373: (TT, wT, NT) => {
+   7574: (pp, op, gp) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19927` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L169) · [Before (L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19927)

```diff
-       d: () => YT
+       c: () => Ip
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19929` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L171) · [Before (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19929)

```diff
-     var dT = NT(8380),
+     var Zp = gp(1396),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19931-L19932` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L173-L177) · [Before (L19931-L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19931-L19932)

```diff
-       rT = NT(7698),
-       xT = NT.n(rT);
+       zp = gp(6752),
+       Op = gp(1521),
+       Dp = gp(1607),
+       ap = gp(1620);
+     const Bp = [...zp.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19934-L19935` → after: `L179-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L179-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L179-L206) · [Before (L19934-L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19934-L19935)

```diff
-     function YT(TT, wT, NT) {
-       return !0 === wT ? yT()(TT, NT) : xT()(wT) ? yT()(TT, wT) : TT
+     function Ip(pp) {
+       const {
+         disabled: op,
+         hideWrapper: gp
+       } = pp, {
+         t: Zp
+       } = (0, Op.D)(), Tp = (pp.advancedMode ? Bp.map((op => [op, pp.callbacks[op]])) : zp.i.map((op => [op, pp.callbacks[op]]))).map((pp => {
+         let [gp, Zp] = pp;
+         return (0, ap.jsx)(lp, {
+           plugin: gp,
+           callbacks: Zp,
+           disabled: op
+         }, gp)
+       }));
+       return gp ? (0, ap.jsx)("div", {
+         className: "PluginsGrid",
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19951-L19972` → after: `L210-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L210-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L210-L236) · [Before (L19951-L19972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19951-L19972)

```diff
-       return xT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
-         return typeof TT
-       } : function(TT) {
-         return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
-       }, xT(TT)
-     }
-     var YT = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       GT = ["points", "pathLength"],
-       oT = {
-         svg: ["viewBox", "children"],
-         polygon: GT,
-         polyline: GT
-       },
-       VT = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       hT = function(TT, wT) {
-         if (!TT || "function" === typeof TT || "boolean" === typeof TT) return null;
- ... (6 more removed lines; see GitHub link above)
+       let {
+         plugin: op,
+         callbacks: {
+           isEnabled: gp,
+           dF: Zp
+         },
+         disabled: zp
+       } = pp;
+       const {
+         t: Bp
+       } = (0, Op.D)(), Ip = gp();
+       return (0, ap.jsxs)(Dp.b, {
+         level: 2,
+         className: Tp()("PluginCard", {
+           PluginCardEnabled: Ip,
+           PluginCardDisabledForm: zp
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19974` → after: `L238-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L238-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L238-L260) · [Before (L19974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19974)

```diff
-         })), yT
+         }), (0, ap.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, ap.jsx)("div", {
+             className: "PluginCardTitle",
+             children: Bp(bp[op])
+           }), (0, ap.jsx)("div", {
+             className: "PluginCardDescription",
+             children: Bp(jp[op])
+           })]
+         }), (0, ap.jsx)("span", {
+           className: "PluginCardToggleLabel",
+           children: Bp(Ip ? "general:on" : "general:off")
+         })]
+       })
+     }
+     const bp = {
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L19976-L20032` → after: `L262-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L262-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L262-L269) · [Before (L19976-L20032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L19976-L20032)

```diff
-       mT = function(TT, wT, NT) {
-         if (!rT()(TT) || "object" !== xT(TT)) return null;
-         var dT = null;
-         return Object.keys(TT).forEach((function(yT) {
-           var rT = TT[yT];
-           VT.includes(yT) && "function" === typeof rT && (dT || (dT = {}), dT[yT] = function(TT, wT, NT) {
-             return function(dT) {
-               return TT(wT, NT, dT), null
-             }
-           }(rT, wT, NT))
-         })), dT
-       }
-   },
-   7864: (TT, wT) => {
-     var NT, dT = Symbol.for("react.element"),
-       yT = Symbol.for("react.portal"),
- ... (41 more removed lines; see GitHub link above)
+       jp = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L20062` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L272) · [Before (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L20062)

```diff
-   8537: (TT, wT, NT) => {
+   37611: (pp, op, gp) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L20168-L20203` → after: `L277-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L277-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L277-L283) · [Before (L20168-L20203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L20168-L20203)

```diff
-     class dT extends Map {
-       constructor(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YT;
-         if (super(), Object.defineProperties(this, {
-             _intern: {
-               value: new Map
-             },
-             _key: {
-               value: wT
-             }
-           }), null != TT)
-           for (const [NT, dT] of TT) this.set(NT, dT)
-       }
-       get(TT) {
-         return super.get(yT(this, TT))
-       }
- ... (20 more removed lines; see GitHub link above)
+     var Zp = gp(1607),
+       Tp = (gp(64), gp(1396)),
+       zp = gp.n(Tp),
+       Op = gp(6752),
+       Dp = gp(432),
+       ap = gp(1521),
+       Bp = gp(1620);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L20205` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L285) · [Before (L20205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L20205)

```diff
-     function rT(TT, wT) {
+     function Ip(pp) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L20207-L20208` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L287-L290) · [Before (L20207-L20208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L20207-L20208)

```diff
-         _intern: NT,
-         _key: dT
+         value: op,
+         onChange: gp,
+         showAll: Tp,
+         disabled: Ip = !1
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L20210-L20211` → after: `L292-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L292-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L292-L320) · [Before (L20210-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L20210-L20211)

```diff
-       const yT = dT(wT);
-       return NT.has(yT) ? NT.get(yT) : (NT.set(yT, wT), wT)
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
+ ... (13 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L20214` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L323) · [Before (L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L20214)

```diff
-     function xT(TT, wT) {
+     function lp(pp) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L20216-L20217` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L325-L330) · [Before (L20216-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L20216-L20217)

```diff
-         _intern: NT,
-         _key: dT
+         mapTypes: op,
+         value: gp,
+         onChange: Tp,
+         showAll: Ip,
+         disabled: lp = !1,
+         children: bp
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L20219-L20372` → after: `L332-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L332-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L332-L360) · [Before (L20219-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L20219-L20372)

```diff
-       const yT = dT(wT);
-       return NT.has(yT) && (wT = NT.get(yT), NT.delete(yT)), wT
-     }
- 
-     function YT(TT) {
-       return null !== TT && "object" === typeof TT ? TT.valueOf() : TT
-     }
-     var GT = NT(8544);
-     const oT = Symbol("implicit");
- 
-     function VT() {
-       var TT = new dT,
-         wT = [],
-         NT = [],
-         yT = oT;
- 
- ... (138 more removed lines; see GitHub link above)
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
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L20376-L20391` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/143.js#L363-L364) · [Before (L20376-L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/143.js#L20376-L20391)

```diff
-   8340: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => rT
-     });
-     var dT = !0,
-       yT = "Invariant failed";
- 
-     function rT(TT, wT) {
-       if (!TT) {
-         if (dT) throw new Error(yT);
-         var NT = "function" === typeof wT ? wT() : wT,
-           rT = NT ? "".concat(yT, ": ").concat(NT) : yT;
-         throw new Error(rT)
-       }
-     }
-   }
+   7569: () => {},
+   37600: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/144.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/144.js#L2)

```diff
- export const ids = [144, 697];
+ export const ids = [144];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L14` → after: `L4-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L73) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L14)

```diff
-   7431: (TT, wT, NT) => {
-     var dT = NT(7440);
- 
-     function yT() {}
- 
-     function rT() {}
-     rT.resetWarningCache = yT, TT.exports = function() {
-       function TT(TT, wT, NT, yT, rT, xT) {
-         if (xT !== dT) {
-           var YT = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw YT.name = "Invariant Violation", YT
+   37613: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => ap
+     });
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(64),
+       Op = gp(6706),
+       Dp = gp(1620);
+ 
+     function ap(pp) {
+       let {
+         locked: op,
+         children: gp
+       } = pp;
+       const Zp = (0, zp.useRef)(null),
+ ... (54 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L16-L66` → after: `L75-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/144.js#L75-L86) · [Before (L16-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/144.js#L16-L66)

```diff
-       }
- 
-       function wT() {
-         return TT
-       }
-       TT.isRequired = TT;
-       var NT = {
-         array: TT,
-         bigint: TT,
-         bool: TT,
-         func: TT,
-         number: TT,
-         object: TT,
-         string: TT,
-         symbol: TT,
-         any: TT,
- ... (35 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function rp(pp) {
+       let {
+         flow: op,
+         close: gp,
+         onCreating: Dp,
+         onCreated: Up,
+         onFailedClosed: rp,
+         join: dp
+       } = pp;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L69-L87` → after: `L89-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L89-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/144.js#L89-L105) · [Before (L69-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/144.js#L69-L87)

```diff
-       } = (0, rT.G)(), wT = (0, dT.useNavigatePreserveSearch)();
-       return (0, YT.c)(), (0, oT.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, oT.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, oT.jsx)(yT.e, {
-             onClick: () => {
-               wT(GT.R)
-             },
-             children: TT("shaderPackListing:backToPacks")
-           })
-         }), (0, oT.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: TT("shaderPackListing:publishTitle")
-         }), (0, oT.jsx)(xT.ShaderPackPublishForm, {
-           existing: null,
- ... (3 more removed lines; see GitHub link above)
+       } = (0, Op.D)(), [vp, Sp] = (0, Tp.useState)(Zp.w), [Rp, Fp] = (0, Tp.useState)(!1), [Ap, yp] = (0, Tp.useState)(!1), [sp, Jp] = (0, Tp.useState)(""), Lp = (0, Tp.useRef)(performance.now()), kp = (0, jp.d)();
+       (0, Tp.useEffect)((() => {
+         (0, Cp.B)()
+       }), []);
+       const Mp = () => (performance.now() - Lp.current) / 1e3,
+         np = pp => ({
+           isEnabled: () => vp.plugins[pp],
+           dF: op => {
+             (0, Cp.u)({
+               plugin: pp,
+               enabled: op
+             }), Sp({
+               ...vp,
+               plugins: {
+                 ...vp.plugins,
+                 [pp]: op
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L93` → after: `L200-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L200-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/144.js#L200-L398) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/144.js#L93)

```diff
-   }
+   },
+   7574: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Ip
+     });
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(6752),
+       Op = gp(1521),
+       Dp = gp(1607),
+       ap = gp(1620);
+     const Bp = [...zp.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function Ip(pp) {
+       const {
+         disabled: op,
+ ... (183 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L48` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L14) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L48)

```diff
-   9098: (TT, wT, NT) => {
-     function dT(TT) {
-       return dT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
-         return typeof TT
-       } : function(TT) {
-         return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
-       }, dT(TT)
-     }
-     Object.defineProperty(wT, "__esModule", {
-       value: !0
-     }), wT.default = void 0;
-     var yT = hT(NT(1318)),
-       rT = function(TT, wT) {
-         if (!wT && TT && TT.__esModule) return TT;
-         if (null === TT || "object" !== dT(TT) && "function" !== typeof TT) return {
-           default: TT
- ... (29 more removed lines; see GitHub link above)
+   7617: (pp, op) => {
+     op.b = function(pp, op) {
+       if (pp && op) {
+         var gp = Array.isArray(op) ? op : op.split(","),
+           Zp = pp.name || "",
+           Tp = (pp.type || "").toLowerCase(),
+           zp = Tp.replace(/\/.*$/, "");
+         return gp.some((function(pp) {
+           var op = pp.trim().toLowerCase();
+           return "." === op.charAt(0) ? Zp.toLowerCase().endsWith(op) : op.endsWith("/*") ? zp === op.replace(/\/.*$/, "") : Tp === op
+         }))
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L52-L79` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L27-L33) · [Before (L52-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L52-L79)

```diff
-     function mT(TT, wT) {
-       var NT = "undefined" !== typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
-       if (!NT) {
-         if (Array.isArray(TT) || (NT = function(TT, wT) {
-             if (!TT) return;
-             if ("string" === typeof TT) return WT(TT, wT);
-             var NT = Object.prototype.toString.call(TT).slice(8, -1);
-             "Object" === NT && TT.constructor && (NT = TT.constructor.name);
-             if ("Map" === NT || "Set" === NT) return Array.from(TT);
-             if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return WT(TT, wT)
-           }(TT)) || wT && TT && "number" === typeof TT.length) {
-           NT && (TT = NT);
-           var dT = 0,
-             yT = function() {};
-           return {
-             s: yT,
- ... (12 more removed lines; see GitHub link above)
+     function Op(pp, op, gp, Zp) {
+       return new(gp || (gp = Promise))((function(Tp, zp) {
+         function Op(pp) {
+           try {
+             ap(Zp.next(pp))
+           } catch (op) {
+             zp(op)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L82-L97` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L36-L37) · [Before (L82-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L82-L97)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var rT, xT = !0,
-         YT = !1;
-       return {
-         s: function() {
-           NT = NT.call(TT)
-         },
-         n: function() {
-           var TT = NT.next();
-           return xT = TT.done, TT
-         },
-         e: function(TT) {
-           YT = !0, rT = TT
-         },
-         f: function() {
+ 
+         function Dp(pp) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L99-L101` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L39-L41) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L99-L101)

```diff
-             xT || null == NT.return || NT.return()
-           } finally {
-             if (YT) throw rT
+             ap(Zp.throw(pp))
+           } catch (op) {
+             zp(op)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L108-L109` → after: `L133-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L133-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L133-L150) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L108-L109)

```diff
-       (null == wT || wT > TT.length) && (wT = TT.length);
-       for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
+       var gp = "function" === typeof Symbol && pp[Symbol.iterator];
+       if (!gp) return pp;
+       var Zp, Tp, zp = gp.call(pp),
+         Op = [];
+       try {
+         for (;
+           (void 0 === op || op-- > 0) && !(Zp = zp.next()).done;) Op.push(Zp.value)
+       } catch (Dp) {
+         Tp = {
+           error: Dp
+         }
+       } finally {
+         try {
+           Zp && !Zp.done && (gp = zp.return) && gp.call(zp)
+         } finally {
+           if (Tp) throw Tp.error
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L114-L116` → after: `L245-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L245-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L245-L266) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L114-L116)

```diff
-       for (var NT = 0; NT < wT.length; NT++) {
-         var dT = wT[NT];
-         dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, dT.key, dT)
+       var gp = function(pp) {
+         var op = pp.name;
+         if (op && -1 !== op.lastIndexOf(".") && !pp.type) {
+           var gp = op.split(".").pop().toLowerCase(),
+             Zp = Ip.get(gp);
+           Zp && Object.defineProperty(pp, "type", {
+             value: Zp,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
+         }
+         return pp
+       }(pp);
+       if ("string" !== typeof gp.path) {
+         var Zp = pp.webkitRelativePath;
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L121-L123` → after: `L300-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L300-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L300-L316) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L121-L123)

```diff
-       return FT = Object.setPrototypeOf || function(TT, wT) {
-         return TT.__proto__ = wT, TT
-       }, FT(TT, wT)
+       return Op(this, void 0, void 0, (function() {
+         var gp;
+         return Dp(this, (function(Zp) {
+           switch (Zp.label) {
+             case 0:
+               return pp.items ? (gp = rp(pp.items).filter((function(pp) {
+                 return "file" === pp.kind
+               })), "drop" !== op ? [2, gp] : [4, Promise.all(gp.map(dp))]) : [3, 2];
+             case 1:
+               return [2, Up(Vp(Zp.sent()))];
+             case 2:
+               return [2, Up(rp(pp.files).map((function(pp) {
+                 return lp(pp)
+               })))]
+           }
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L127-L147` → after: `L320-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L320-L329) · [Before (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L127-L147)

```diff
-       var wT = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (TT) {
-           return !1
-         }
-       }();
-       return function() {
-         var NT, yT = AT(TT);
-         if (wT) {
-           var rT = AT(this).constructor;
-           NT = Reflect.construct(yT, arguments, rT)
-         } else NT = yT.apply(this, arguments);
- ... (5 more removed lines; see GitHub link above)
+       return pp.filter((function(pp) {
+         return -1 === bp.indexOf(pp.name)
+       }))
+     }
+ 
+     function rp(pp) {
+       if (null === pp) return [];
+       for (var op = [], gp = 0; gp < pp.length; gp++) {
+         var Zp = pp[gp];
+         op.push(Zp)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L152` → after: `L341-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L341-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L341-L430) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L152)

```diff
-       if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return pp.reduce((function(pp, op) {
+         return Bp(Bp([], ap(pp), !1), ap(Array.isArray(op) ? Vp(op) : [op]), !1)
+       }), [])
+     }
+ 
+     function vp(pp) {
+       var op = pp.getAsFile();
+       if (!op) return Promise.reject("".concat(pp, " is not a File"));
+       var gp = lp(op);
+       return Promise.resolve(gp)
+     }
+ 
+     function Sp(pp) {
+       return Op(this, void 0, void 0, (function() {
+         return Dp(this, (function(op) {
+           return [2, pp.isDirectory ? Rp(pp) : Fp(pp)]
+ ... (74 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L157-L159` → after: `L435-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L435-L443) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L157-L159)

```diff
-       return AT = Object.setPrototypeOf ? Object.getPrototypeOf : function(TT) {
-         return TT.__proto__ || Object.getPrototypeOf(TT)
-       }, AT(TT)
+       for (var op = 1; op < arguments.length; op++) {
+         var gp = null != arguments[op] ? arguments[op] : {};
+         op % 2 ? sp(Object(gp), !0).forEach((function(op) {
+           Lp(pp, op, gp[op])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : sp(Object(gp)).forEach((function(op) {
+           Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
+         }))
+       }
+       return pp
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L202-L417` → after: `L455-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L455-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L455-L472) · [Before (L202-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L202-L417)

```diff
-         function xT(TT, wT) {
-           var NT;
-           return function(TT, wT) {
-             if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
-           }(this, xT), DT(ST(NT = rT.call(this, TT, wT)), "handleFormat", (function(TT) {
-             var wT = NT.props.format;
-             return wT ? wT(TT) : TT
-           })), DT(ST(NT), "handleUpdate", (function() {
-             if (NT.slider) {
-               var TT = NT.props.orientation,
-                 wT = (0, GT.capitalize)(MT.orientation[TT].dimension),
-                 dT = NT.slider["offset".concat(wT)],
-                 yT = NT.handle["offset".concat(wT)];
-               NT.setState({
-                 limit: dT - yT,
-                 grab: yT / 2
- ... (200 more removed lines; see GitHub link above)
+     function kp(pp, op) {
+       return function(pp) {
+         if (Array.isArray(pp)) return pp
+       }(pp) || function(pp, op) {
+         var gp = null == pp ? null : "undefined" !== typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
+         if (null == gp) return;
+         var Zp, Tp, zp = [],
+           Op = !0,
+           Dp = !1;
+         try {
+           for (gp = gp.call(pp); !(Op = (Zp = gp.next()).done) && (zp.push(Zp.value), !op || zp.length !== op); Op = !0);
+         } catch (ap) {
+           Dp = !0, Tp = ap
+         } finally {
+           try {
+             Op || null == gp.return || gp.return()
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L484-L509` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L476-L478) · [Before (L484-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L484-L509)

```diff
-       }
-       TT.isRequired = TT;
-       var NT = {
-         array: TT,
-         bigint: TT,
-         bool: TT,
-         func: TT,
-         number: TT,
-         object: TT,
-         string: TT,
-         symbol: TT,
-         any: TT,
-         arrayOf: wT,
-         element: TT,
-         elementType: TT,
-         instanceOf: wT,
- ... (10 more removed lines; see GitHub link above)
+       }(pp, op) || Mp(pp, op) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L585-L587` → after: `L481-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L481-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L481-L487) · [Before (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L585-L587)

```diff
-             function YT() {
-               xT(rT)
-             }
+     function Mp(pp, op) {
+       if (pp) {
+         if ("string" === typeof pp) return np(pp, op);
+         var gp = Object.prototype.toString.call(pp).slice(8, -1);
+         return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? np(pp, op) : void 0
+       }
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L589-L598` → after: `L489-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L489-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L489-L503) · [Before (L589-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L589-L598)

```diff
-             function GT() {
-               var TT = Date.now();
-               if (NT) {
-                 if (TT - yT < 2) return;
-                 dT = !0
-               } else NT = !0, dT = !1, setTimeout(YT, wT);
-               yT = TT
-             }
-             return GT
-           }(this.refresh.bind(this), 20)
+     function np(pp, op) {
+       (null == op || op > pp.length) && (op = pp.length);
+       for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
+       return Zp
+     }
+     var Xp = "file-invalid-type",
+       mp = "file-too-large",
+       Wp = "file-too-small",
+       cp = "too-many-files",
+       Gp = function(pp) {
+         pp = Array.isArray(pp) && 1 === pp.length ? pp[0] : pp;
+         var op = Array.isArray(pp) ? "one of ".concat(pp.join(", ")) : pp;
+         return {
+           code: Xp,
+           message: "File type must be ".concat(op)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L600-L642` → after: `L505-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L505-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L505-L509) · [Before (L600-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L600-L642)

```diff
-         return TT.prototype.addObserver = function(TT) {
-           ~this.observers_.indexOf(TT) || this.observers_.push(TT), this.connected_ || this.connect_()
-         }, TT.prototype.removeObserver = function(TT) {
-           var wT = this.observers_,
-             NT = wT.indexOf(TT);
-           ~NT && wT.splice(NT, 1), !wT.length && this.connected_ && this.disconnect_()
-         }, TT.prototype.refresh = function() {
-           this.updateObservers_() && this.refresh()
-         }, TT.prototype.updateObservers_ = function() {
-           var TT = this.observers_.filter((function(TT) {
-             return TT.gatherActive(), TT.hasActive()
-           }));
-           return TT.forEach((function(TT) {
-             return TT.broadcastActive()
-           })), TT.length > 0
-         }, TT.prototype.connect_ = function() {
- ... (27 more removed lines; see GitHub link above)
+       },
+       wp = function(pp) {
+         return {
+           code: mp,
+           message: "File is larger than ".concat(pp, " ").concat(1 === pp ? "byte" : "bytes")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L647` → after: `L513-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L513-L516) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L647)

```diff
-         return TT && TT.ownerDocument && TT.ownerDocument.defaultView || rT
+         return {
+           code: Wp,
+           message: "File is smaller than ".concat(pp, " ").concat(1 === pp ? "byte" : "bytes")
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L649` → after: `L518-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L518-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L518-L537) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L649)

```diff
-       mT = AT(0, 0, 0, 0);
+       Hp = {
+         code: cp,
+         message: "Too many files"
+       };
+ 
+     function Yp(pp, op) {
+       var gp = "application/x-moz-file" === pp.type || (0, Ap.b)(pp, op);
+       return [gp, gp ? null : Gp(op)]
+     }
+ 
+     function xp(pp, op, gp) {
+       if (Qp(pp.size))
+         if (Qp(op) && Qp(gp)) {
+           if (pp.size > gp) return [!1, wp(gp)];
+           if (pp.size < op) return [!1, Pp(op)]
+         } else {
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L652` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L540) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L652)

```diff
-       return parseFloat(TT) || 0
+       return void 0 !== pp && null !== pp
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L656-L659` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L544) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L656-L659)

```diff
-       for (var wT = [], NT = 1; NT < arguments.length; NT++) wT[NT - 1] = arguments[NT];
-       return wT.reduce((function(wT, NT) {
-         return wT + WT(TT["border-" + NT + "-width"])
-       }), 0)
+       return "function" === typeof pp.isPropagationStopped ? pp.isPropagationStopped() : "undefined" !== typeof pp.cancelBubble && pp.cancelBubble
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L663-L671` → after: `L548-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L548-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L548-L606) · [Before (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L663-L671)

```diff
-       var wT = TT.clientWidth,
-         NT = TT.clientHeight;
-       if (!wT && !NT) return mT;
-       var dT = hT(TT).getComputedStyle(TT),
-         yT = function(TT) {
-           for (var wT = {}, NT = 0, dT = ["top", "right", "bottom", "left"]; NT < dT.length; NT++) {
-             var yT = dT[NT],
-               rT = TT["padding-" + yT];
-             wT[yT] = WT(rT)
+       return pp.dataTransfer ? Array.prototype.some.call(pp.dataTransfer.types, (function(pp) {
+         return "Files" === pp || "application/x-moz-file" === pp
+       })) : !!pp.target && !!pp.target.files
+     }
+ 
+     function tp(pp) {
+       pp.preventDefault()
+     }
+ 
+     function ep() {
+       for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
+       return function(pp) {
+         for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
+         return op.some((function(op) {
+           return !Ep(pp) && op && op.apply(void 0, [pp].concat(Zp)), Ep(pp)
+         }))
+ ... (43 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L673-L684` → after: `L608-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L608-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L608-L619) · [Before (L673-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L673-L684)

```diff
-           return wT
-         }(dT),
-         rT = yT.left + yT.right,
-         xT = yT.top + yT.bottom,
-         YT = WT(dT.width),
-         GT = WT(dT.height);
-       if ("border-box" === dT.boxSizing && (Math.round(YT + rT) !== wT && (YT -= BT(dT, "left", "right") + rT), Math.round(GT + xT) !== NT && (GT -= BT(dT, "top", "bottom") + xT)), ! function(TT) {
-           return TT === hT(TT).document.documentElement
-         }(TT)) {
-         var oT = Math.round(YT + rT) - wT,
-           VT = Math.round(GT + xT) - NT;
-         1 !== Math.abs(oT) && (YT -= oT), 1 !== Math.abs(VT) && (GT -= VT)
+         }
+         return zp
+       }(pp, op) || zo(pp, op) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function zo(pp, op) {
+       if (pp) {
+         if ("string" === typeof pp) return Oo(pp, op);
+         var gp = Object.prototype.toString.call(pp).slice(8, -1);
+         return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? Oo(pp, op) : void 0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L688-L692` → after: `L622-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L622-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L622-L638) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L688-L692)

```diff
-     var RT = "undefined" !== typeof SVGGraphicsElement ? function(TT) {
-       return TT instanceof hT(TT).SVGGraphicsElement
-     } : function(TT) {
-       return TT instanceof hT(TT).SVGElement && "function" === typeof TT.getBBox
-     };
+ 
+     function Oo(pp, op) {
+       (null == op || op > pp.length) && (op = pp.length);
+       for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
+       return Zp
+     }
+ 
+     function Do(pp, op) {
+       var gp = Object.keys(pp);
+       if (Object.getOwnPropertySymbols) {
+         var Zp = Object.getOwnPropertySymbols(pp);
+         op && (Zp = Zp.filter((function(op) {
+           return Object.getOwnPropertyDescriptor(pp, op).enumerable
+         }))), gp.push.apply(gp, Zp)
+       }
+       return gp
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L695-L698` → after: `L641-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L641-L649) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L695-L698)

```diff
-       return yT ? RT(TT) ? function(TT) {
-         var wT = TT.getBBox();
-         return AT(0, 0, wT.width, wT.height)
-       }(TT) : FT(TT) : mT
+       for (var op = 1; op < arguments.length; op++) {
+         var gp = null != arguments[op] ? arguments[op] : {};
+         op % 2 ? Do(Object(gp), !0).forEach((function(op) {
+           Bo(pp, op, gp[op])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Do(Object(gp)).forEach((function(op) {
+           Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
+         }))
+       }
+       return pp
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L701-L706` → after: `L652-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L652-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L652-L672) · [Before (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L701-L706)

```diff
-     function AT(TT, wT, NT, dT) {
-       return {
-         x: TT,
-         y: wT,
-         width: NT,
-         height: dT
+     function Bo(pp, op, gp) {
+       return op in pp ? Object.defineProperty(pp, op, {
+         value: gp,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : pp[op] = gp, pp
+     }
+ 
+     function Io(pp, op) {
+       if (null == pp) return {};
+       var gp, Zp, Tp = function(pp, op) {
+         if (null == pp) return {};
+         var gp, Zp, Tp = {},
+           zp = Object.keys(pp);
+         for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || (Tp[gp] = pp[gp]);
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L709-L711` → after: `L676-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L676-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L676-L683) · [Before (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L709-L711)

```diff
-     var DT = function() {
-         function TT(TT) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = AT(0, 0, 0, 0), this.target = TT
+     var bo = (0, Zp.forwardRef)((function(pp, op) {
+       var gp = pp.children,
+         Tp = Co(Io(pp, Np)),
+         zp = Tp.open,
+         Op = Io(Tp, po);
+       return (0, Zp.useImperativeHandle)(op, (function() {
+         return {
+           open: zp
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L713-L743` → after: `L685-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L685-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L685-L701) · [Before (L713-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L713-L743)

```diff
-         return TT.prototype.isActive = function() {
-           var TT = ST(this.target);
-           return this.contentRect_ = TT, TT.width !== this.broadcastWidth || TT.height !== this.broadcastHeight
-         }, TT.prototype.broadcastRect = function() {
-           var TT = this.contentRect_;
-           return this.broadcastWidth = TT.width, this.broadcastHeight = TT.height, TT
-         }, TT
-       }(),
-       MT = function(TT, wT) {
-         var NT = function(TT) {
-           var wT = TT.x,
-             NT = TT.y,
-             dT = TT.width,
-             yT = TT.height,
-             rT = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
-             xT = Object.create(rT.prototype);
- ... (15 more removed lines; see GitHub link above)
+       }), [zp]), Zp.createElement(Zp.Fragment, null, gp(ao(ao({}, Op), {}, {
+         open: zp
+       })))
+     }));
+     bo.displayName = "Dropzone";
+     var jo = {
+       disabled: !1,
+       getFilesFromEvent: function(pp) {
+         return Op(this, void 0, void 0, (function() {
+           return Dp(this, (function(op) {
+             return jp(pp) && jp(pp.dataTransfer) ? [2, ip(pp.dataTransfer, pp.type)] : function(pp) {
+               return jp(pp) && jp(pp.target)
+             }(pp) ? [2, qp(pp)] : Array.isArray(pp) && pp.every((function(pp) {
+               return "getFile" in pp && "function" === typeof pp.getFile
+             })) ? [2, Cp(pp)] : [2, []]
+           }))
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L745-L755` → after: `L703-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L703-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L703-L835) · [Before (L745-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L745-L755)

```diff
-       uT = function() {
-         function TT(TT, wT, NT) {
-           if (this.activeObservations_ = [], this.observations_ = new dT, "function" !== typeof TT) throw new TypeError("The callback provided as parameter 1 is not a function.");
-           this.callback_ = TT, this.controller_ = wT, this.callbackCtx_ = NT
-         }
-         return TT.prototype.observe = function(TT) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
-             if (!(TT instanceof hT(TT).Element)) throw new TypeError('parameter 1 is not of type "Element".');
-             var wT = this.observations_;
-             wT.has(TT) || (wT.set(TT, new DT(TT)), this.controller_.addObserver(this), this.controller_.refresh())
+       maxSize: 1 / 0,
+       minSize: 0,
+       multiple: !0,
+       maxFiles: 0,
+       preventDropOnDocument: !0,
+       noClick: !1,
+       noKeyboard: !1,
+       noDrag: !1,
+       noDragEventsBubbling: !1,
+       validator: null,
+       useFsAccessApi: !0,
+       autoFocus: !1
+     };
+     bo.defaultProps = jo, bo.propTypes = {
+       children: zp().func,
+       accept: zp().objectOf(zp().arrayOf(zp().string)),
+ ... (117 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L757-L762` → after: `L837-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L837-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L837-L845) · [Before (L757-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L757-L762)

```diff
-         }, TT.prototype.unobserve = function(TT) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
-             if (!(TT instanceof hT(TT).Element)) throw new TypeError('parameter 1 is not of type "Element".');
-             var wT = this.observations_;
-             wT.has(TT) && (wT.delete(TT), wT.size || this.controller_.removeObserver(this))
+       }), [cp, po, mp, zo]);
+       var Do = (0, Zp.useRef)([]),
+         bo = function(pp) {
+           Wp.current && Wp.current.contains(pp.target) || (pp.preventDefault(), Do.current = [])
+         };
+       (0, Zp.useEffect)((function() {
+         return Vp && (document.addEventListener("dragover", tp, !1), document.addEventListener("drop", bo, !1)),
+           function() {
+             Vp && (document.removeEventListener("dragover", tp), document.removeEventListener("drop", bo))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L764-L769` → after: `L847-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L847-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L847-L889) · [Before (L764-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L764-L769)

```diff
-         }, TT.prototype.disconnect = function() {
-           this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
-         }, TT.prototype.gatherActive = function() {
-           var TT = this;
-           this.clearActive(), this.observations_.forEach((function(wT) {
-             wT.isActive() && TT.activeObservations_.push(wT)
+       }), [Wp, Vp]), (0, Zp.useEffect)((function() {
+         return !Tp && dp && Wp.current && Wp.current.focus(),
+           function() {}
+       }), [Wp, dp, Tp]);
+       var Co = (0, Zp.useCallback)((function(pp) {
+           Ap ? Ap(pp) : console.error(pp)
+         }), [Ap]),
+         ro = (0, Zp.useCallback)((function(pp) {
+           pp.preventDefault(), pp.persist(), no(pp), Do.current = [].concat(Zo(Do.current), [pp.target]), hp(pp) && Promise.resolve(zp(pp)).then((function(op) {
+             if (!Ep(pp) || Fp) {
+               var gp = op.length,
+                 Zp = gp > 0 && function(pp) {
+                   var op = pp.files,
+                     gp = pp.accept,
+                     Zp = pp.minSize,
+                     Tp = pp.maxSize,
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L771-L777` → after: `L891-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L891-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L891-L1042) · [Before (L771-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L771-L777)

```diff
-         }, TT.prototype.broadcastActive = function() {
-           if (this.hasActive()) {
-             var TT = this.callbackCtx_,
-               wT = this.activeObservations_.map((function(TT) {
-                 return new MT(TT.target, TT.broadcastRect())
-               }));
-             this.callback_.call(TT, wT, TT), this.clearActive()
+         }), [zp, Ip, Co, Fp, Mp, Dp, Op, ap, Bp, sp]),
+         Vo = (0, Zp.useCallback)((function(pp) {
+           pp.preventDefault(), pp.persist(), no(pp);
+           var op = hp(pp);
+           if (op && pp.dataTransfer) try {
+             pp.dataTransfer.dropEffect = "copy"
+           } catch (gp) {}
+           return op && bp && bp(pp), !1
+         }), [bp, Fp]),
+         vo = (0, Zp.useCallback)((function(pp) {
+           pp.preventDefault(), pp.persist(), no(pp);
+           var op = Do.current.filter((function(pp) {
+               return Wp.current && Wp.current.contains(pp)
+             })),
+             gp = op.indexOf(pp.target); - 1 !== gp && op.splice(gp, 1), Do.current = op, op.length > 0 || (Pp({
+             type: "setDraggedFiles",
+ ... (136 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L779-L796` → after: `L1044-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1044-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L1044-L1111) · [Before (L779-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L779-L796)

```diff
-         }, TT.prototype.clearActive = function() {
-           this.activeObservations_.splice(0)
-         }, TT.prototype.hasActive = function() {
-           return this.activeObservations_.length > 0
-         }, TT
-       }(),
-       fT = "undefined" !== typeof WeakMap ? new WeakMap : new dT,
-       kT = function TT(wT) {
-         if (!(this instanceof TT)) throw new TypeError("Cannot call a class as a function.");
-         if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-         var NT = oT.getInstance(),
-           dT = new uT(wT, NT, this);
-         fT.set(this, dT)
-       };
-     ["observe", "unobserve", "disconnect"].forEach((function(TT) {
-       kT.prototype[TT] = function() {
- ... (2 more removed lines; see GitHub link above)
+         }), [Wp, Ao, yo, so, Jo, ro, Vo, vo, Ro, Sp, Rp, Tp]),
+         mo = (0, Zp.useCallback)((function(pp) {
+           pp.stopPropagation()
+         }), []),
+         Wo = (0, Zp.useMemo)((function() {
+           return function() {
+             var pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               op = pp.refKey,
+               gp = void 0 === op ? "ref" : op,
+               Zp = pp.onChange,
+               Tp = pp.onClick,
+               zp = Io(pp, go);
+             return ao(ao({}, Bo({
+               accept: Mp,
+               multiple: ap,
+               type: "file",
+ ... (52 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L798-L799` → after: `L1113-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/145.js#L1113-L1115) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/145.js#L798-L799)

```diff
-     }));
-     const XT = "undefined" !== typeof rT.ResizeObserver ? rT.ResizeObserver : kT
+     }
+ 
+     function Uo() {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L1)

```diff
- /*! For license information please see li2brt.146.1bba3ee7.chunk.js.LICENSE.txt */
+ /*! For license information please see wzxp2c.146.015edb7e.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L5-L210` → after: `L5-L16555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L5-L16555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L5-L16555) · [Before (L5-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L5-L210)

```diff
-   39643: (TT, wT) => {
-     var NT = "anchor",
-       dT = [9875],
-       yT = "f13d",
-       rT = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     wT.e = {
-       prefix: "fas",
-       iconName: NT,
-       icon: [576, 512, dT, yT, rT]
-     }, wT.h = wT.e
-   },
-   9410: (TT, wT) => {
-     Object.defineProperty(wT, "__esModule", {
-       value: !0
-     });
-     var NT = "bolt",
- ... (190 more removed lines; see GitHub link above)
+   8814: function(pp, op, gp) {
+     var Zp;
+     ! function() {
+       var Tp, zp = 1e9,
+         Op = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         Dp = !0,
+         ap = "[DecimalError] ",
+         Bp = ap + "Invalid argument: ",
+         Ip = ap + "Exponent out of range: ",
+         lp = Math.floor,
+ ... (16535 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L212-L214` → after: `L16557-L19417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR16557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L16557-L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L16557-L19417) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L212-L214)

```diff
-           if (rT = dT[wT.toLowerCase()]) return rT === NT;
-           if (rT = yT[wT.toLowerCase()]) return rT === NT
-         } else if ("number" === typeof wT) return wT === NT;
+           return pp > op && (gp = pp, pp = op, op = gp),
+             function(gp) {
+               return Math.max(pp, Math.min(op, gp))
+             }
+         }(Op[0], Op[pp - 1])), Zp = pp > 2 ? so : yo, Tp = zp = null, lp
+       }
+ 
+       function lp(op) {
+         return null == op || isNaN(op = +op) ? gp : (Tp || (Tp = Zp(Op.map(pp), Dp, ap)))(pp(Bp(op)))
+       }
+       return lp.invert = function(gp) {
+           return Bp(op((zp || (zp = Zp(Dp, Op.map(pp), jo)))(gp)))
+         }, lp.domain = function(pp) {
+           return arguments.length ? (Op = Array.from(pp, So), Ip()) : Op.slice()
+         }, lp.range = function(pp) {
+           return arguments.length ? (Dp = Array.from(pp), Ip()) : Dp.slice()
+ ... (2845 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L217-L283` → after: `L19447-L19715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR19447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L19447-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L19447-L19715) · [Before (L217-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L217-L283)

```diff
-     };
-     var dT = (wT = TT.exports = NT).code = wT.codes = {
-         backspace: 8,
-         tab: 9,
-         enter: 13,
-         shift: 16,
-         ctrl: 17,
-         alt: 18,
-         "pause/break": 19,
-         "caps lock": 20,
-         esc: 27,
-         space: 32,
-         "page up": 33,
-         "page down": 34,
-         end: 35,
-         home: 36,
- ... (51 more removed lines; see GitHub link above)
+   },
+   8596: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Zp
+     });
+     var Zp = {
+       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
+       get: function(pp) {
+         return Zp[pp]
+       },
+       set: function(pp, op) {
+         if ("string" === typeof pp) Zp[pp] = op;
+         else {
+           var gp = Object.keys(pp);
+           gp && gp.length && gp.forEach((function(op) {
+             Zp[op] = pp[op]
+ ... (253 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L285-L291` → after: `L19717-L19810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR19717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L19717-L19810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L19717-L19810) · [Before (L285-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L285-L291)

```diff
-     for (rT = 97; rT < 123; rT++) dT[String.fromCharCode(rT)] = rT - 32;
-     for (var rT = 48; rT < 58; rT++) dT[rT - 48] = rT;
-     for (rT = 1; rT < 13; rT++) dT["f" + rT] = rT + 111;
-     for (rT = 0; rT < 10; rT++) dT["numpad " + rT] = rT + 96;
-     var xT = wT.names = wT.title = {};
-     for (rT in dT) xT[dT[rT]] = rT;
-     for (var YT in yT) dT[YT] = yT[YT]
+ 
+     function sp(pp, op) {
+       var gp = [],
+         Zp = [];
+       return Zp = Array.isArray(op) ? op.map((function(pp) {
+         return Rp(pp)
+       })) : [Rp(op)], yp(pp).forEach((function(pp) {
+         var op = Tp()(pp, "type.displayName") || Tp()(pp, "type.name"); - 1 !== Zp.indexOf(op) && gp.push(pp)
+       })), gp
+     }
+ 
+     function Jp(pp, op) {
+       var gp = sp(pp, op);
+       return gp && gp[0]
+     }
+     var Lp = function(pp) {
+ ... (78 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L293-L294` → after: `L19812-L19830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR19812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L19812-L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L19812-L19830) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L293-L294)

```diff
-   7431: (TT, wT, NT) => {
-     var dT = NT(7440);
+   8073: (pp, op, gp) => {
+     function Zp(pp, op) {
+       for (var gp in pp)
+         if ({}.hasOwnProperty.call(pp, gp) && (!{}.hasOwnProperty.call(op, gp) || pp[gp] !== op[gp])) return !1;
+       for (var Zp in op)
+         if ({}.hasOwnProperty.call(op, Zp) && !{}.hasOwnProperty.call(pp, Zp)) return !1;
+       return !0
+     }
+     gp.d(op, {
+       d: () => Zp
+     })
+   },
+   8824: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Ip
+     });
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L296` → after: `L19832-L19838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR19832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L19832-L19838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L19832-L19838) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L296)

```diff
-     function yT() {}
+     function Op(pp) {
+       return Op = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
+         return typeof pp
+       } : function(pp) {
+         return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
+       }, Op(pp)
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L298-L303` → after: `L19840-L20031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR19840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L19840-L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L19840-L20031) · [Before (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L298-L303)

```diff
-     function rT() {}
-     rT.resetWarningCache = yT, TT.exports = function() {
-       function TT(TT, wT, NT, yT, rT, xT) {
-         if (xT !== dT) {
-           var YT = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw YT.name = "Invariant Violation", YT
+     function Dp(pp, op) {
+       var gp = Object.keys(pp);
+       if (Object.getOwnPropertySymbols) {
+         var Zp = Object.getOwnPropertySymbols(pp);
+         op && (Zp = Zp.filter((function(op) {
+           return Object.getOwnPropertyDescriptor(pp, op).enumerable
+         }))), gp.push.apply(gp, Zp)
+       }
+       return gp
+     }
+ 
+     function ap(pp) {
+       for (var op = 1; op < arguments.length; op++) {
+         var gp = null != arguments[op] ? arguments[op] : {};
+         op % 2 ? Dp(Object(gp), !0).forEach((function(op) {
+           Bp(pp, op, gp[op])
+ ... (176 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L310-L334` → after: `L20143-L20254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR20143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L20143-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L20143-L20254) · [Before (L310-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L310-L334)

```diff
-       TT.isRequired = TT;
-       var NT = {
-         array: TT,
-         bigint: TT,
-         bool: TT,
-         func: TT,
-         number: TT,
-         object: TT,
-         string: TT,
-         symbol: TT,
-         any: TT,
-         arrayOf: wT,
-         element: TT,
-         elementType: TT,
-         instanceOf: wT,
-         node: TT,
- ... (9 more removed lines; see GitHub link above)
+       return this
+     }
+ 
+     function Tp(pp, op) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof pp ? this.interpolator(pp) : this.range(pp);
+           break;
+         default:
+           this.domain(pp), "function" === typeof op ? this.interpolator(op) : this.range(op)
+       }
+       return this
+     }
+     gp.d(op, {
+ ... (96 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L337-L338` → after: `L20257-L20265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR20257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L20257-L20265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L20257-L20265) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L337-L338)

```diff
-   7422: (TT, wT, NT) => {
-     TT.exports = NT(7431)()
+   8828: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Zp
+     });
+     Array.prototype.slice;
+ 
+     function Zp(pp) {
+       return "object" === typeof pp && "length" in pp ? pp : Array.from(pp)
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L340-L341` → after: `L20267-L20275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR20267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L20267-L20275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L20267-L20275) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L340-L341)

```diff
-   7440: TT => {
-     TT.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   8722: (pp, op, gp) => {
+     function Zp(pp) {
+       return function() {
+         return pp
+       }
+     }
+     gp.d(op, {
+       b: () => Zp
+     })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L343` → after: `L20277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR20277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L20277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L20277) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L343)

```diff
-   40534: (TT, wT, NT) => {
+   8725: (pp, op, gp) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L345` → after: `L20279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR20279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L20279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L20279) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L345)

```diff
-       e: () => xT
+       c: () => Bp
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L347-L482` → after: `L20281-L20390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR20281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L20281-L20390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/146.js#L20281-L20390) · [Before (L347-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/146.js#L347-L482)

```diff
-     var dT = NT(78);
-     const yT = dT.useLayoutEffect;
-     const rT = function(TT) {
-       var wT = (0, dT.useRef)(TT);
-       return yT((function() {
-         wT.current = TT
-       })), wT
-     };
-     var xT = function(TT) {
-       var wT = rT(TT);
-       (0, dT.useEffect)((function() {
-         var TT = function(TT) {
-           var NT;
-           if (null != wT.current && (NT = wT.current(TT)), TT.defaultPrevented && (TT.returnValue = ""), "string" === typeof NT) return TT.returnValue = NT, NT
-         };
-         return window.addEventListener("beforeunload", TT),
- ... (120 more removed lines; see GitHub link above)
+     const Zp = Math.PI,
+       Tp = 2 * Zp,
+       zp = 1e-6,
+       Op = Tp - zp;
+ 
+     function Dp(pp) {
+       this._ += pp[0];
+       for (let op = 1, gp = pp.length; op < gp; ++op) this._ += arguments[op] + pp[op]
+     }
+     class ap {
+       constructor(pp) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == pp ? Dp : function(pp) {
+           let op = Math.floor(pp);
+           if (!(op >= 0)) throw new Error(`invalid digits: ${pp}`);
+           if (op > 15) return Dp;
+           const gp = 10 ** op;
+ ... (94 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L2)

```diff
- export const ids = [147];
+ export const ids = [147, 711];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L5)

```diff
-   7431: (TT, wT, NT) => {
-     var dT = NT(7440);
+   7603: (pp, op, gp) => {
+     var Zp = gp(7610);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L48-L49) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L48-L49)

```diff
-   7422: (TT, wT, NT) => {
-     TT.exports = NT(7431)()
+   7600: (pp, op, gp) => {
+     pp.exports = gp(7603)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L51)

```diff
-   7440: TT => {
+   7610: pp => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L54)

```diff
-   36980: (TT, wT, NT) => {
+   9260: (pp, op, gp) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L56)

```diff
-       CreateCustomLobby: () => ET
+       default: () => Ip
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L58-L85` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L58-L64) · [Before (L58-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L58-L85)

```diff
-     var dT = NT(1501),
-       yT = (NT(36984), NT(6587)),
-       rT = NT(78),
-       xT = NT(2139),
-       YT = NT(1318),
-       GT = NT.n(YT),
-       oT = NT(5122),
-       VT = NT(1345),
-       hT = NT(1424),
-       mT = NT(2918),
-       WT = NT(1828),
-       BT = NT(36992),
-       FT = NT(1414),
-       RT = NT(136),
-       ST = NT(1891),
-       AT = NT(26),
- ... (12 more removed lines; see GitHub link above)
+     var Zp = gp(2023),
+       Tp = gp(1954),
+       zp = gp(1521),
+       Op = gp(9264),
+       Dp = gp(9241),
+       ap = gp(9224),
+       Bp = gp(1620);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L87-L93` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L66) · [Before (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L87-L93)

```diff
-     function ET(TT) {
-       var wT, NT, YT, ET;
-       let {
-         gameNameWithVariation: iT,
-         close: cT,
-         initialDefaultGamemode: KT
-       } = TT;
+     function Ip() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L96-L241` → after: `L69-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L69-L73) · [Before (L96-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L96-L241)

```diff
-       } = (0, FT.G)(), PT = (0, ST.useNavigatePreserveSearch)(), [qT, zT] = (0, rT.useState)("Enter"), [sT, aT] = (0, rT.useState)(""), pT = rT.useRef(null), nT = null === (wT = fT.c[iT]) || void 0 === wT ? void 0 : wT.showWorldsInsteadOfCustomLobbies, vT = nT ? 1 : null === (NT  … [truncated]
-       KT || (KT = "classic_creative" === iT || "classic_creativeFlat" === iT ? "creative" : "classic" === iT ? "peaceful" : "survival");
-       const CT = {
-         baseOptions: {
-           gameNameWithVariation: nT ? "classic" : iT,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
-           mapType: "classic_creativeFlat" === iT ? "flat" : "default",
-           schematicIdList: []
- ... (130 more removed lines; see GitHub link above)
+       } = (0, zp.D)(), op = (0, Zp.useNavigatePreserveSearch)();
+       return (0, Dp.d)(), (0, Bp.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, Bp.jsx)("div", {
+           className: "ShaderPackPublishBack",
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L243-L246` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L75-L76) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L243-L246)

```diff
-             domRef: pT,
-             onValueChange: (TT, wT) => {
-               const NT = (0, XT.gb)(TT);
-               HT("name", NT), pT.current.value = NT
+             onClick: () => {
+               op(ap.Q)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L248-L249` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L78) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L248-L249)

```diff
-             maxLength: XT.D,
-             defaultValue: ZT.baseOptions.name
+             children: pp("shaderPackListing:backToPacks")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L251-L275` → after: `L80-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L80-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L80-L87) · [Before (L251-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L251-L275)

```diff
-         });
-       return (0, LT.jsxs)("div", {
-         className: GT()("CreateCustomLobby", {
-           CreateCustomLobbySuccess: "Success" === qT,
-           AdvancedMode: JT
-         }),
-         children: [(0, LT.jsx)(eT.b, {
-           children: jT(nT ? "homePage:createWorld" : "homePage:createCustomLobby")
-         }), "Success" === qT && (0, LT.jsxs)("div", {
-           className: "CreateCustomLobbySuccessOverlay",
-           children: [(0, LT.jsxs)("div", {
-             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
-             children: [(0, LT.jsx)(lT.d, {
-               name: "check"
-             }), (0, LT.jsx)(DT.e, {})]
-           }), (0, LT.jsx)("div", {
- ... (9 more removed lines; see GitHub link above)
+         }), (0, Bp.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: pp("shaderPackListing:publishTitle")
+         }), (0, Bp.jsx)(Op.ShaderPackPublishForm, {
+           existing: null,
+           onPublished: pp => {
+             op((0, ap.T)(pp.packId), {
+               replace: !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L667-L777` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/147.js#L93) · [Before (L667-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/147.js#L667-L777)

```diff
- 
-     function BT(TT) {
-       let {
-         ownedSchematics: wT,
-         currentWorldSchematicId: NT,
-         onClose: dT
-       } = TT;
-       yT.NotificationProvider.showCustomPopup({
-         body: TT => (0, hT.jsx)(WT, {
-           ownedSchematics: wT,
-           currentWorldSchematicId: NT,
-           onClose: TT
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: dT,
-         unlockPointerKey: "schematicListPopup"
- ... (95 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4-L5` → after: `L4-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L4-L469) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L4-L5)

```diff
-   7431: (TT, wT, NT) => {
-     var dT = NT(7440);
+   9348: (pp, op, gp) => {
+     function Zp(pp) {
+       return Zp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
+         return typeof pp
+       } : function(pp) {
+         return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
+       }, Zp(pp)
+     }
+     Object.defineProperty(op, "__esModule", {
+       value: !0
+     }), op.default = void 0;
+     var Tp = lp(gp(1396)),
+       zp = function(pp, op) {
+         if (!op && pp && pp.__esModule) return pp;
+         if (null === pp || "object" !== Zp(pp) && "function" !== typeof pp) return {
+           default: pp
+ ... (450 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L48-L49` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L512-L513) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L48-L49)

```diff
-   7422: (TT, wT, NT) => {
-     TT.exports = NT(7431)()
+   7600: (pp, op, gp) => {
+     pp.exports = gp(7603)()
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L51` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L515) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L51)

```diff
-   7440: TT => {
+   7610: pp => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L54-L57` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L518-L520) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L54-L57)

```diff
-   36992: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => mT,
-       d: () => BT
+   9357: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => Fp
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L59-L104` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L522-L523) · [Before (L59-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L59-L104)

```diff
-     var dT = NT(78),
-       yT = NT(1720),
-       rT = NT(1414),
-       xT = NT(1842),
-       YT = NT(6038),
-       GT = NT(7372),
-       oT = NT(1501),
-       VT = NT(1535),
-       hT = NT(1513);
- 
-     function mT(TT) {
-       let {
-         loading: wT,
-         schematics: NT,
-         onSchematicPicked: dT,
-         selectedSchematicIdList: yT = [],
- ... (30 more removed lines; see GitHub link above)
+     var Zp = function() {
+         if ("undefined" !== typeof Map) return Map;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L106-L147` → after: `L525-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L525-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L525-L533) · [Before (L106-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L106-L147)

```diff
-     function WT(TT) {
-       let {
-         ownedSchematics: wT,
-         currentWorldSchematicId: NT,
-         onClose: yT
-       } = TT;
-       const {
-         t: xT
-       } = (0, rT.G)(), [YT, WT] = (0, dT.useState)(null);
-       return (0, hT.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === YT && (0, hT.jsxs)(hT.Fragment, {
-           children: [(0, hT.jsx)(VT.b, {
-             role: "heading",
-             "aria-level": 1,
-             children: xT("worldBuilder:schematicList")
- ... (26 more removed lines; see GitHub link above)
+         function pp(pp, op) {
+           var gp = -1;
+           return pp.some((function(pp, Zp) {
+             return pp[0] === op && (gp = Zp, !0)
+           })), gp
+         }
+         return function() {
+           function op() {
+             this.__entries__ = []
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L149-L151` → after: `L535-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L535-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L535-L579) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L149-L151)

```diff
-         })]
-       })
-     }
+           return Object.defineProperty(op.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+             },
+             enumerable: !0,
+             configurable: !0
+           }), op.prototype.get = function(op) {
+             var gp = pp(this.__entries__, op),
+               Zp = this.__entries__[gp];
+             return Zp && Zp[1]
+           }, op.prototype.set = function(op, gp) {
+             var Zp = pp(this.__entries__, op);
+             ~Zp ? this.__entries__[Zp][1] = gp : this.__entries__.push([op, gp])
+           }, op.prototype.delete = function(op) {
+             var gp = this.__entries__,
+               Zp = pp(gp, op);
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L153-L191` → after: `L581-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L581-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L581-L583) · [Before (L153-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L153-L191)

```diff
-     function BT(TT) {
-       let {
-         ownedSchematics: wT,
-         currentWorldSchematicId: NT,
-         onClose: dT
-       } = TT;
-       yT.NotificationProvider.showCustomPopup({
-         body: TT => (0, hT.jsx)(WT, {
-           ownedSchematics: wT,
-           currentWorldSchematicId: NT,
-           onClose: TT
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: dT,
-         unlockPointerKey: "schematicListPopup"
-       })
- ... (23 more removed lines; see GitHub link above)
+             function zp() {
+               gp && (gp = !1, pp()), Zp && ap()
+             }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L193-L255` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L585-L587) · [Before (L193-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L193-L255)

```diff
-     function MT(TT) {
-       let {
-         onFilePicked: wT
-       } = TT;
-       const {
-         t: NT
-       } = (0, FT.G)(), [dT, yT] = (0, hT.useState)(null), {
-         getRootProps: rT,
-         getInputProps: xT,
-         isDragActive: YT
-       } = (0, GT.b)({
-         onDrop: TT => {
-           TT.length > 0 && yT(TT[0])
-         },
-         useFsAccessApi: !1
-       }), oT = dT && dT.size > 1024 * BT.Tc;
- ... (47 more removed lines; see GitHub link above)
+             function Dp() {
+               Op(zp)
+             }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L257-L299` → after: `L589-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L589-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L589-L595) · [Before (L257-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L257-L299)

```diff
-     function uT(TT) {
-       let {
-         ownedSchematics: wT,
-         onClose: NT,
-         onChosenPreset: dT,
-         onChosenFile: yT
-       } = TT;
-       const {
-         t: rT
-       } = (0, FT.G)();
-       return (0, DT.jsxs)(DT.Fragment, {
-         children: [(0, DT.jsx)(AT.b, {
-           role: "heading",
-           "aria-level": 1,
-           children: rT("worldBuilder:loadSchematic")
-         }), (0, DT.jsxs)("div", {
- ... (27 more removed lines; see GitHub link above)
+             function ap() {
+               var pp = Date.now();
+               if (gp) {
+                 if (pp - Tp < 2) return;
+                 Zp = !0
+               } else gp = !0, Zp = !1, setTimeout(Dp, op);
+               Tp = pp
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L301-L308` → after: `L597-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L597-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L597-L649) · [Before (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L301-L308)

```diff
-           })]
-         })]
-       })
-     }
-     var fT = NT(7372),
-       kT = NT(2139),
-       XT = NT(6327),
-       UT = NT(414);
+             return ap
+           }(this.refresh.bind(this), 20)
+         }
+         return pp.prototype.addObserver = function(pp) {
+           ~this.observers_.indexOf(pp) || this.observers_.push(pp), this.connected_ || this.connect_()
+         }, pp.prototype.removeObserver = function(pp) {
+           var op = this.observers_,
+             gp = op.indexOf(pp);
+           ~gp && op.splice(gp, 1), !op.length && this.connected_ && this.disconnect_()
+         }, pp.prototype.refresh = function() {
+           this.updateObservers_() && this.refresh()
+         }, pp.prototype.updateObservers_ = function() {
+           var pp = this.observers_.filter((function(pp) {
+             return pp.gatherActive(), pp.hasActive()
+           }));
+           return pp.forEach((function(pp) {
+ ... (37 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L311-L375` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L652) · [Before (L311-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L311-L375)

```diff
-       var wT;
-       let {
-         ownedSchematics: NT,
-         onClose: dT,
-         onChosenEdit: yT,
-         onChosenNew: rT,
-         onChosenDownload: xT
-       } = TT;
-       const {
-         t: GT
-       } = (0, FT.G)(), [oT, VT] = (0, hT.useState)("choose"), [mT, BT] = (0, hT.useState)(null), [RT, MT] = (0, hT.useState)(null);
-       return (0, DT.jsxs)(DT.Fragment, {
-         children: [(0, DT.jsx)(AT.b, {
-           role: "heading",
-           "aria-level": 1,
-           children: GT("worldBuilder:saveSchematic")
- ... (49 more removed lines; see GitHub link above)
+       return parseFloat(pp) || 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L379-L459` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L656-L659) · [Before (L379-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L379-L459)

```diff
-       let {
-         type: wT,
-         prepopName: NT,
-         ownedSchematics: dT,
-         onSubmit: yT,
-         onBack: rT
-       } = TT;
-       const {
-         t: xT
-       } = (0, FT.G)(), [YT, GT] = (0, hT.useState)(""), [oT, mT] = (0, hT.useState)(""), [BT, RT] = (0, hT.useState)(null), [ST, AT] = (0, hT.useState)(!0), MT = TT => {
-         var yT;
-         TT = null !== (yT = TT) && void 0 !== yT ? yT : YT;
-         const rT = (0, UT.ob)(TT, "new" === wT || "existing" === wT && TT !== NT);
-         return rT ? (RT(xT(rT.translationKey, rT.params)), !1) : "new" === wT && dT.find((wT => wT.name === TT)) ? (RT(xT("worldBuilder:schematicAlreadyExists")), !1) : (RT(null), !0)
-       };
-       return (0, DT.jsxs)("div", {
- ... (65 more removed lines; see GitHub link above)
+       for (var op = [], gp = 1; gp < arguments.length; gp++) op[gp - 1] = arguments[gp];
+       return op.reduce((function(op, gp) {
+         return op + jp(pp["border-" + gp + "-width"])
+       }), 0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L461-L490` → after: `L661-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L661-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L661-L671) · [Before (L461-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L461-L490)

```diff
-     var gT = NT(1876),
-       eT = NT(1475),
-       LT = NT(1345);
-     async function ET(TT) {
-       var wT;
-       let NT;
-       try {
-         const wT = await LT.userContextManager.getCurrentUserContext();
-         NT = await gT.e.makeSocialApiRequest("/social/get-custom-game-live-counts", wT, {
-           schematicId: TT
-         })
-       } catch (rT) {
-         return console.warn("Couldn't count a custom game's players before saving over it", rT), !0
-       }
-       if (!((null === (wT = NT) || void 0 === wT ? void 0 : wT.players) >= 1)) return !0;
-       const dT = function(TT) {
- ... (14 more removed lines; see GitHub link above)
+ 
+     function Cp(pp) {
+       var op = pp.clientWidth,
+         gp = pp.clientHeight;
+       if (!op && !gp) return bp;
+       var Zp = lp(pp).getComputedStyle(pp),
+         Tp = function(pp) {
+           for (var op = {}, gp = 0, Zp = ["top", "right", "bottom", "left"]; gp < Zp.length; gp++) {
+             var Tp = Zp[gp],
+               zp = pp["padding-" + Tp];
+             op[Tp] = jp(zp)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L492-L498` → after: `L673-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L673-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L673-L686) · [Before (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L492-L498)

```diff
-         },
-         confirmText: "general:save",
-         cancelText: "general:cancel",
-         destructive: !0,
-         unlockPointerKey: "gameUpdatePrompt",
-         middleScreenPopupContainerClassName: "GameUpdatePrompt"
-       }).getResult()
+           return op
+         }(Zp),
+         zp = Tp.left + Tp.right,
+         Op = Tp.top + Tp.bottom,
+         Dp = jp(Zp.width),
+         ap = jp(Zp.height);
+       if ("border-box" === Zp.boxSizing && (Math.round(Dp + zp) !== op && (Dp -= qp(Zp, "left", "right") + zp), Math.round(ap + Op) !== gp && (ap -= qp(Zp, "top", "bottom") + Op)), ! function(pp) {
+           return pp === lp(pp).document.documentElement
+         }(pp)) {
+         var Bp = Math.round(Dp + zp) - op,
+           Ip = Math.round(ap + Op) - gp;
+         1 !== Math.abs(Bp) && (Dp -= Bp), 1 !== Math.abs(Ip) && (ap -= Ip)
+       }
+       return rp(Tp.left, Tp.top, Dp, ap)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L500-L504` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L688-L692) · [Before (L500-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L500-L504)

```diff
-     var iT = NT(2496),
-       cT = NT(1424),
-       KT = NT(2230),
-       jT = NT(40621);
-     let PT = null;
+     var ip = "undefined" !== typeof SVGGraphicsElement ? function(pp) {
+       return pp instanceof lp(pp).SVGGraphicsElement
+     } : function(pp) {
+       return pp instanceof lp(pp).SVGElement && "function" === typeof pp.getBBox
+     };
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L507-L510` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L695-L698) · [Before (L507-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L507-L510)

```diff
-       iT.gameBridge.send("sendChatMessage", {
-         BV: `//export ${TT}`,
-         channelName: null
-       })
+       return Tp ? ip(pp) ? function(pp) {
+         var op = pp.getBBox();
+         return rp(0, 0, op.width, op.height)
+       }(pp) : Cp(pp) : bp
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L513-L641` → after: `L701-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L701-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L701-L755) · [Before (L513-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L513-L641)

```diff
-     function zT(TT, wT) {
-       if ("devDownloadJson" !== TT) ! function(TT, wT) {
-         const NT = cT.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, xT.e)().websocketUrl);
-         let GT = !1;
-         const oT = async (TT, wT) => {
-           if (GT) return;
-           GT = !0;
-           const {
-             gameNameWithVariation: dT,
-             lobbyName: yT
-           } = (0, xT.e)(), YT = {
-             gameNameWithVariation: dT,
-             lobbyName: yT
-           };
-           return await (0, LT.postJsonWithMetricsCookiesAndJsonResponse)(`${NT}/schematic/${TT}`, rT.n[TT].toBuffer({
-             ...YT,
- ... (113 more removed lines; see GitHub link above)
+     function rp(pp, op, gp, Zp) {
+       return {
+         x: pp,
+         y: op,
+         width: gp,
+         height: Zp
+       }
+     }
+     var dp = function() {
+         function pp(pp) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = rp(0, 0, 0, 0), this.target = pp
+         }
+         return pp.prototype.isActive = function() {
+           var pp = Up(this.target);
+           return this.contentRect_ = pp, pp.width !== this.broadcastWidth || pp.height !== this.broadcastHeight
+         }, pp.prototype.broadcastRect = function() {
+ ... (39 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L643-L648` → after: `L757-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L757-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L757-L762) · [Before (L643-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L643-L648)

```diff
-         });
-         else if ("Plugin|WorldBuilder|ListSchematics" === TT)(0, YT.d)({
-           ownedSchematics: Array.isArray(wT) ? wT : wT.schematics,
-           currentWorldSchematicId: Array.isArray(wT) ? null : wT.currentWorldSchematicId,
-           onClose: () => {
-             oT("cancel", {})
+         }, pp.prototype.unobserve = function(pp) {
+           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
+           if ("undefined" !== typeof Element && Element instanceof Object) {
+             if (!(pp instanceof lp(pp).Element)) throw new TypeError('parameter 1 is not of type "Element".');
+             var op = this.observations_;
+             op.has(pp) && (op.delete(pp), op.size || this.controller_.removeObserver(this))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L650-L672` → after: `L764-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L764-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L764-L769) · [Before (L650-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L650-L672)

```diff
-         });
-         else if ("Plugin|WorldBuilder|ExportWorld" === TT) {
-           var VT;
-           const TT = null !== (VT = wT.schematic) && void 0 !== VT ? VT : wT;
-           (0, fT.p)({
-             schematic: TT,
-             inSourceWorld: TT.schematicId === wT.currentWorldSchematicId,
-             presetGameCategory: (0, jT.m)(),
-             onClose: () => {
-               oT("cancel", {})
-             }
-           })
-         } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === TT) {
-           var hT;
-           if (!Array.isArray(wT) || "string" !== typeof wT[0] || "string" !== typeof wT[1]) return;
-           const [TT, NT] = wT;
- ... (7 more removed lines; see GitHub link above)
+         }, pp.prototype.disconnect = function() {
+           this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
+         }, pp.prototype.gatherActive = function() {
+           var pp = this;
+           this.clearActive(), this.observations_.forEach((function(op) {
+             op.isActive() && pp.activeObservations_.push(op)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L674-L680` → after: `L771-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L771-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L771-L796) · [Before (L674-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L674-L680)

```diff
-         } else console.error(`Unknown plugin message type ${TT}`)
-       }(TT, wT);
-       else {
-         const TT = JSON.stringify(wT.data, null, 2);
-         (0, KT.downloadBlob)(new Blob([TT], {
-           type: "application/json"
-         }), wT.filename)
+         }, pp.prototype.broadcastActive = function() {
+           if (this.hasActive()) {
+             var pp = this.callbackCtx_,
+               op = this.activeObservations_.map((function(pp) {
+                 return new Vp(pp.target, pp.broadcastRect())
+               }));
+             this.callback_.call(pp, op, pp), this.clearActive()
+           }
+         }, pp.prototype.clearActive = function() {
+           this.activeObservations_.splice(0)
+         }, pp.prototype.hasActive = function() {
+           return this.activeObservations_.length > 0
+         }, pp
+       }(),
+       Sp = "undefined" !== typeof WeakMap ? new WeakMap : new Zp,
+       Rp = function pp(op) {
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L682` → after: `L798-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/148.js#L798-L799) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/148.js#L682)

```diff
-     }
+     }));
+     const Fp = "undefined" !== typeof zp.ResizeObserver ? zp.ResizeObserver : Rp
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/149.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149, 150];
+ export const ids = [149];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L5-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/149.js#L5-L343) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/149.js#L4)

```diff
-   7447: (TT, wT, NT) => {
+   40681: (pp, op) => {
+     var gp = "anchor",
+       Zp = [9875],
+       Tp = "f13d",
+       zp = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     op.d = {
+       prefix: "fas",
+       iconName: gp,
+       icon: [576, 512, Zp, Tp, zp]
+     }, op.h = op.d
+   },
+   9667: (pp, op) => {
+     Object.defineProperty(op, "__esModule", {
+       value: !0
+     });
+     var gp = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/149.js#L345) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/149.js#L6-L7)

```diff
-       d: () => xT,
-       g: () => rT
+       d: () => Op
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/149.js#L347-L366) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/149.js#L9-L17)

```diff
-     var dT = NT(1424),
-       yT = NT(1876);
-     async function rT(TT, wT) {
-       try {
-         return await yT.e.getGame(TT, wT, !0)
-       } catch (NT) {
-         if ((0, yT.h)(NT)) throw NT;
-         return console.error("Failed to get game, asking again", NT), await yT.e.getGame(TT, wT, !0)
-       }
+     var Zp = gp(64);
+     const Tp = Zp.useLayoutEffect;
+     const zp = function(pp) {
+       var op = (0, Zp.useRef)(pp);
+       return Tp((function() {
+         op.current = pp
+       })), op
+     };
+     var Op = function(pp) {
+       var op = zp(pp);
+       (0, Zp.useEffect)((function() {
+         var pp = function(pp) {
+           var gp;
+           if (null != op.current && (gp = op.current(pp)), pp.defaultPrevented && (pp.returnValue = ""), "string" === typeof gp) return pp.returnValue = gp, gp
+         };
+         return window.addEventListener("beforeunload", pp),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19-L238` → after: `L368-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L368-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/149.js#L368-L476) · [Before (L19-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/149.js#L19-L238)

```diff
-     async function xT(TT) {
-       const wT = await fetch(`${dT.clientSideServerUrls.s3Url}/${TT}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === wT.status || 403 === wT.status) return null;
-       if (!wT.ok) throw new Error(`Failed to download the texture pack (${wT.status})`);
-       return await wT.json()
-     }
-   },
-   11731: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => mT,
-       h: () => GT,
-       l: () => oT,
- ... (204 more removed lines; see GitHub link above)
+   },
+   41470: pp => {
+     var op, gp = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       Zp = /OS X/.test(gp),
+       Tp = /Opera/.test(gp),
+       zp = !/like Gecko/.test(gp) && !Tp,
+       Op = pp.exports = {
+         0: Zp ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L240-L248` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L478-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/149.js#L478-L482) · [Before (L240-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/149.js#L240-L248)

```diff
-       return {
-         target: {
-           ...await (0, mT.c)(VT, RT, NT, !1),
-           postCookies: DT
-         },
-         matchedAt: BT,
-         freshMs: mT.b
-       }
-     }
+     for (op = 58; op < 65; ++op) Op[op] = String.fromCharCode(op);
+     for (op = 48; op < 58; ++op) Op[op] = op - 48 + "";
+     for (op = 65; op < 91; ++op) Op[op] = String.fromCharCode(op);
+     for (op = 96; op < 106; ++op) Op[op] = "<num-" + (op - 96) + ">";
+     for (op = 112; op < 136; ++op) Op[op] = "F" + (op - 111)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/150.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/150.js#L2)

```diff
- export const ids = [150];
+ export const ids = [150, 151];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/150.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/150.js#L4)

```diff
-   7447: (TT, wT, NT) => {
+   7621: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/150.js#L6-L10) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/150.js#L6-L10)

```diff
-       d: () => xT,
-       g: () => rT
-     });
-     var dT = NT(1424),
-       yT = NT(1876);
+       b: () => Op,
+       d: () => zp
+     });
+     var Zp = gp(1531),
+       Tp = gp(2011);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/150.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/150.js#L13)

```diff
-         return await yT.e.getGame(TT, wT, !0)
+         return await Tp.d.getGame(pp, op, !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/150.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/150.js#L15-L16)

```diff
-         if ((0, yT.h)(NT)) throw NT;
-         return console.error("Failed to get game, asking again", NT), await yT.e.getGame(TT, wT, !0)
+         if ((0, Tp.f)(gp)) throw gp;
+         return console.error("Failed to get game, asking again", gp), await Tp.d.getGame(pp, op, !0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/150.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/150.js#L20)

```diff
-       const wT = await fetch(`${dT.clientSideServerUrls.s3Url}/${TT}`, {
+       const op = await fetch(`${Zp.clientSideServerUrls.s3Url}/${pp}`, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/150.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/150.js#L26)

```diff
-       if (!wT.ok) throw new Error(`Failed to download the texture pack (${wT.status})`);
+       if (!op.ok) throw new Error(`Failed to download the texture pack (${op.status})`);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L30` → after: `L30-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L30-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/150.js#L30-L131) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/150.js#L30)

```diff
-   42238: (TT, wT, NT) => {
+   12023: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => bp,
+       e: () => ap,
+       f: () => Bp,
+       g: () => lp,
+       k: () => jp
+     });
+     var Zp = gp(762),
+       Tp = gp(1571),
+       zp = gp(2389);
+     const Op = 5e3;
+ 
+     function Dp(pp) {
+       return pp.code !== Zp.o.REQUEST_TO_MATCHMAKING || !0 === pp.debugResult.Qo ? null : void 0 !== pp.debugResult.error ? (0, zp.f)(pp.debugResult.error) ? "unreachable" : null : pp.message === Zp.s || pp.message === Zp.k ? "noServer" : null
+     }
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L34` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/150.js#L135) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/150.js#L34)

```diff
-     var dT = NT(7447);
+     var Zp = gp(7621);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L38-L39` → after: `L139-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L139-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/150.js#L139-L246) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/150.js#L38-L39)

```diff
-         packKey: async wT => (await (0, dT.g)(TT, wT)).customTexturePackKey,
-         fetchPack: dT.d
+         packKey: async op => (await (0, Zp.d)(pp, op)).customTexturePackKey,
+         fetchPack: Zp.b
+       }
+     }
+   },
+   55559: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       fetchGuestContext: () => qp,
+       guestJoinTarget: () => vp,
+       guestJoinWithPack: () => ip,
+       guestPackForGame: () => Cp,
+       invalidateGuestTrafficCode: () => Vp
+     });
+     var Zp = gp(1571),
+       Tp = gp(1531),
+       zp = gp(2011),
+ ... (92 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/151.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/151.js#L4)

```diff
-   7465: (TT, wT, NT) => {
+   7621: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/151.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/151.js#L7)

```diff
-       e: () => oT
+       d: () => zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/151.js#L9-L17) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/151.js#L9-L17)

```diff
-     var dT = NT(78),
-       yT = NT(1828),
-       rT = NT(1414),
-       xT = NT(120),
-       YT = NT(5658),
-       GT = NT(1513);
- 
-     function oT() {
-       return !(0, xT.isMobile)()
+     var Zp = gp(1531),
+       Tp = gp(2011);
+     async function zp(pp, op) {
+       try {
+         return await Tp.d.getGame(pp, op, !0)
+       } catch (gp) {
+         if ((0, Tp.f)(gp)) throw gp;
+         return console.error("Failed to get game, asking again", gp), await Tp.d.getGame(pp, op, !0)
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L198-L612` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/151.js#L38-L39) · [Before (L198-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/151.js#L198-L612)

```diff
-         loading: NT,
-         error: rT,
-         setError: xT,
-         onFiles: async function(NT) {
-           if (!YT.current) {
-             YT.current = !0, yT(!0), xT(null);
-             try {
-               await TT(await (0, VT.c)(NT))
-             } catch (dT) {
-               dT instanceof hT.e ? xT((0, mT.l)(wT, dT.translationKey, dT.params)) : (console.error("Failed to load the shader pack", dT), xT(wT("shaderPack:unexpectedError")))
-             } finally {
-               YT.current = !1, yT(!1)
-             }
-           }
-         }
-       }
- ... (399 more removed lines; see GitHub link above)
+         packKey: async op => (await (0, Zp.d)(pp, op)).customTexturePackKey,
+         fetchPack: Zp.b
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L5-L30` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L4-L7) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L5-L30)

```diff
-   8784: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       Graph: () => sT,
-       debug: () => LN,
-       default: () => iN,
-       graphlib: () => rT,
-       layout: () => BN,
-       util: () => EN,
-       version: () => rw
-     });
-     var dT = Object.defineProperty,
-       yT = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? dT(TT, wT, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: NT
- ... (10 more removed lines; see GitHub link above)
+   7642: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Ip,
+       d: () => Bp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L32-L246` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L9-L14) · [Before (L32-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L32-L246)

```diff
-     var xT = Object.defineProperty,
-       YT = (TT, wT) => {
-         for (var NT in wT) xT(TT, NT, {
-           get: wT[NT],
-           enumerable: !0
-         })
-       },
-       GT = class {
-         constructor(TT) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (199 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(1954),
+       zp = gp(1521),
+       Op = gp(106),
+       Dp = gp(5889),
+       ap = gp(1620);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L248-L263` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L16-L17) · [Before (L248-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L248-L263)

```diff
-     function VT(TT, wT) {
-       void 0 !== TT[wT] && !--TT[wT] && delete TT[wT]
-     }
- 
-     function hT(TT, wT, NT, dT) {
-       let yT = "" + wT,
-         rT = "" + NT;
-       if (!TT && yT > rT) {
-         let TT = yT;
-         yT = rT, rT = TT
-       }
-       return yT + "\x01" + rT + "\x01" + (void 0 === dT ? "\0" : dT)
-     }
- 
-     function mT(TT, wT) {
-       return hT(TT, wT.v, wT.w, wT.name)
+     function Bp() {
+       return !(0, Op.isMobile)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L267-L368` → after: `L21-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L21-L39) · [Before (L267-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L267-L368)

```diff
-       let wT = {
-           options: {
-             directed: TT.isDirected(),
-             multigraph: TT.isMultigraph(),
-             compound: TT.isCompound()
-           },
-           nodes: BT(TT),
-           edges: FT(TT)
-         },
-         NT = TT.graph();
-       return void 0 !== NT && (wT.value = structuredClone(NT)), wT
-     }
- 
-     function BT(TT) {
-       return TT.nodes().map((wT => {
-         let NT = TT.node(wT),
- ... (86 more removed lines; see GitHub link above)
+       let {
+         disabled: op,
+         openFolderPicker: gp,
+         onFiles: Op
+       } = pp;
+       const {
+         t: Ip
+       } = (0, zp.D)(), lp = (0, Zp.useRef)(null);
+       return (0, ap.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, ap.jsx)("input", {
+           ref: lp,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L370-L377` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L41-L51) · [Before (L370-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L370-L377)

```diff
-         }));
-         let VT = YT.length;
-         for (let hT = 1; hT < VT && (yT = !1, xT++, oT(), yT); hT++);
-         if (xT === VT - 1 && (yT = !1, oT(), yT)) throw new Error("The graph contains a negative weight cycle");
-         return rT
-       }(TT, String(wT), NT || AT, dT || function(wT) {
-         var NT;
-         return null != (NT = TT.outEdges(wT)) ? NT : []
+         }), Bp() && (0, ap.jsx)(Tp.d, {
+           disabled: op,
+           onClick: gp,
+           children: Ip("general:chooseFolder")
+         }), (0, ap.jsx)(Tp.d, {
+           disabled: op,
+           onClick: () => {
+             (0, Dp.f)(lp.current)
+           },
+           children: Ip("general:chooseZip")
+         })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L382-L490` → after: `L73-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L73-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L73-L102) · [Before (L382-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L382-L490)

```diff
-       let wT, NT = {},
-         dT = [];
- 
-       function yT(dT) {
-         var rT, xT;
-         dT in NT || (NT[dT] = !0, wT.push(dT), null == (rT = TT.successors(dT)) || rT.forEach(yT), null == (xT = TT.predecessors(dT)) || xT.forEach(yT))
-       }
-       return TT.nodes().forEach((function(TT) {
-         wT = [], yT(TT), wT.length && dT.push(wT)
-       })), dT
-     }
-     var uT = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
- ... (93 more removed lines; see GitHub link above)
+       let {
+         diagnostics: op,
+         more: gp = 0,
+         t: Zp
+       } = pp;
+       return (0, zp.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [op.map(((pp, op) => {
+           const gp = (0, Tp.i)(pp),
+             Dp = function(pp, op) {
+               const gp = (0, Tp.e)(null !== pp && void 0 !== pp ? pp : []);
+               if (0 === gp.length) return null;
+               return gp.map((pp => pp.map((pp => op(Op[pp]))).join(", "))).join("; ")
+             }(pp.variants, Zp);
+           return (0, zp.jsxs)("li", {
+             children: [gp && (0, zp.jsx)("span", {
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L501-L534` → after: `L107-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L107-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L107-L123) · [Before (L501-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L501-L534)

```diff
-       let wT = 0,
-         NT = [],
-         dT = {},
-         yT = [];
- 
-       function rT(xT) {
-         var YT;
-         let GT = dT[xT] = {
-           onStack: !0,
-           lowlink: wT,
-           index: wT++
-         };
-         if (NT.push(xT), null == (YT = TT.successors(xT)) || YT.forEach((function(TT) {
-             if (TT in dT) {
-               let wT = dT[TT];
-               null != wT && wT.onStack && (GT.lowlink = Math.min(GT.lowlink, wT.index))
- ... (18 more removed lines; see GitHub link above)
+       let {
+         className: op,
+         label: gp,
+         diagnostics: Tp,
+         t: Op
+       } = pp;
+       return 0 === Tp.length ? null : (0, zp.jsxs)(zp.Fragment, {
+         children: [(0, zp.jsxs)("div", {
+           className: op,
+           children: [(0, zp.jsx)(Zp.e, {
+             name: "triangle-exclamation"
+           }), " ", Op(gp)]
+         }), (0, zp.jsx)(Dp, {
+           diagnostics: Tp,
+           t: Op
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L538-L558` → after: `L145-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L145-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L145-L179) · [Before (L538-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L538-L558)

```diff
-       return UT(TT).filter((function(wT) {
-         var NT;
-         let dT = wT[0];
-         return !!dT && (wT.length > 1 || 1 === wT.length && (null != (NT = TT.outEdges(dT, dT)) ? NT : []).length > 0)
-       }))
-     }
-     var bT = () => 1;
- 
-     function gT(TT, wT, NT) {
-       return function(TT, wT, NT) {
-         let dT = {},
-           yT = TT.nodes();
-         return yT.forEach((function(TT) {
-           let rT = {};
-           dT[TT] = rT, rT[TT] = {
-             distance: 0,
- ... (5 more removed lines; see GitHub link above)
+       let {
+         busy: op,
+         disabled: gp,
+         onFiles: Zp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, Bp.D)(), {
+         getRootProps: Ip,
+         getInputProps: lp,
+         isDragActive: bp,
+         open: Cp
+       } = (0, Op.d)({
+         onDrop: Zp,
+         noClick: !0,
+         noKeyboard: !0,
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L560-L585` → after: `L181-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L181-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L181-L189) · [Before (L560-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L560-L585)

```diff
-           })), NT(TT).forEach((function(NT) {
-             let dT = NT.v === TT ? NT.w : NT.v,
-               yT = wT(NT);
-             rT[dT] = {
-               distance: yT,
-               predecessor: TT
-             }
-           }))
-         })), yT.forEach((function(TT) {
-           let wT = dT[TT];
-           wT && yT.forEach((function(NT) {
-             let rT = dT[NT];
-             rT && yT.forEach((function(NT) {
-               let dT = rT[TT],
-                 yT = wT[NT],
-                 xT = rT[NT];
- ... (10 more removed lines; see GitHub link above)
+           }), (0, qp.jsx)("div", {
+             className: "ShaderPackDropZoneInstructions",
+             children: Tp((0, jp.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+           }), (0, qp.jsx)(jp.b, {
+             disabled: gp,
+             openFolderPicker: Cp,
+             onFiles: Zp
+           })]
+         })]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L607-L697` → after: `L194-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L194-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L194-L210) · [Before (L607-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L607-L697)

```diff
-       try {
-         LT(TT)
-       } catch (wT) {
-         if (wT instanceof eT) return !1;
-         throw wT
-       }
-       return !0
-     }
- 
-     function iT(TT, wT, NT, dT, yT) {
-       Array.isArray(wT) || (wT = [wT]);
-       let rT = wT => {
-           var NT;
-           return null != (NT = TT.isDirected() ? TT.successors(wT) : TT.neighbors(wT)) ? NT : []
-         },
-         xT = {};
- ... (75 more removed lines; see GitHub link above)
+       const {
+         t: op
+       } = (0, Bp.D)(), [gp, Tp] = (0, Zp.useState)(!1), [zp, Op] = (0, Zp.useState)(null), Dp = (0, Zp.useRef)(!1);
+       return {
+         loading: gp,
+         error: zp,
+         setError: Op,
+         onFiles: async function(gp) {
+           if (!Dp.current) {
+             Dp.current = !0, Tp(!0), Op(null);
+             try {
+               await pp(await (0, Ip.e)(gp))
+             } catch (Zp) {
+               Zp instanceof lp.d ? Op((0, bp.m)(op, Zp.translationKey, Zp.params)) : (console.error("Failed to load the shader pack", Zp), Op(op("shaderPack:unexpectedError")))
+             } finally {
+               Dp.current = !1, Tp(!1)
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L792` → after: `L226-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L226-L229) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L792)

```diff
-       return wT()
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Zp = {};
+       for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
+       return pp(op, Zp).replace(/\0(\w+)\0/g, ((pp, op) => gp[op]))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L797-L807` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L233) · [Before (L797-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L797-L807)

```diff
-       return TT + "" + ++QT
-     }
- 
-     function Tw(TT, wT) {
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == wT && (wT = TT, TT = 0);
-       let dT = TT => TT < wT;
-       NT < 0 && (dT = TT => wT < TT);
-       let yT = [];
-       for (let rT = TT; dT(rT); rT += NT) yT.push(rT);
-       return yT
+       return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L847-L992` → after: `L237-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L237-L240) · [Before (L847-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L847-L992)

```diff
-       TT._prev._next = TT._next, TT._next._prev = TT._prev, delete TT._next, delete TT._prev
-     }
- 
-     function Yw(TT, wT) {
-       if ("_next" !== TT && "_prev" !== TT) return wT
-     }
-     var Gw = class {
-         constructor() {
-           yT(this, "_sentinel");
-           let TT = {};
-           TT._next = TT._prev = TT, this._sentinel = TT
-         }
-         dequeue() {
-           let TT = this._sentinel,
-             wT = TT._prev;
-           if (wT !== TT) return xw(wT), wT
- ... (130 more removed lines; see GitHub link above)
+       const op = new Map(pp.map((pp => [ap(pp).join("."), pp])));
+       if (0 === op.size) return [];
+       const gp = Ip([...op.values()]);
+       return 0 === gp[0].length ? [] : gp
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L996-L1017` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L244) · [Before (L996-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L996-L1017)

```diff
-       TT.graph().dummyChains = [], TT.edges().forEach((wT => function(TT, wT) {
-         let NT, dT, yT, rT = wT.v,
-           xT = TT.node(rT).rank,
-           YT = wT.w,
-           GT = TT.node(YT).rank,
-           oT = wT.name,
-           VT = TT.edge(wT),
-           hT = VT.labelRank;
-         if (GT === xT + 1) return;
-         for (TT.removeEdge(wT), yT = 0, ++xT; xT < GT; ++yT, ++xT) VT.points = [], dT = {
-           width: 0,
-           height: 0,
-           edgeLabel: VT,
-           edgeObj: wT,
-           rank: xT
-         }, NT = aT(TT, "edge", dT, "_d"), xT === hT && (dT.width = VT.width, dT.height = VT.height, dT.dummy = "edge-label", dT.labelpos = VT.labelpos), TT.setEdge(rT, NT, {
- ... (6 more removed lines; see GitHub link above)
+       return Tp.map((op => op(pp)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1021-L1044` → after: `L249-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L249-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L249-L258) · [Before (L1021-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1021-L1044)

```diff
-       let wT = {};
-       TT.sources().forEach((function NT(dT) {
-         let yT = TT.node(dT);
-         if (Object.hasOwn(wT, dT)) return yT.rank;
-         wT[dT] = !0;
-         let rT = TT.outEdges(dT),
-           xT = rT ? rT.map((wT => null == wT ? Number.POSITIVE_INFINITY : NT(wT.w) - TT.edge(wT).minlen)) : [],
-           YT = CT(Math.min, xT);
-         return YT === Number.POSITIVE_INFINITY && (YT = 0), yT.rank = YT
-       }))
-     }
- 
-     function Rw(TT, wT) {
-       return TT.node(wT.w).rank - TT.node(wT.v).rank - TT.edge(wT).minlen
-     }
-     var Sw = function(TT) {
- ... (8 more removed lines; see GitHub link above)
+       const op = Tp.map((op => new Set(pp.map(op)))),
+         gp = op.reduce(((pp, op) => pp * op.size), 1),
+         Zp = op.every(((pp, op) => 1 === pp.size || pp.size === Bp[op]));
+       if (gp === pp.length && Zp) return [Tp.filter(((pp, gp) => 1 === op[gp].size)).map((op => op(pp[0])))];
+       let zp = null;
+       for (let Op = 0; Op < Tp.length; Op++) {
+         if (1 === op[Op].size) continue;
+         const gp = lp(pp, Tp[Op]).flatMap(Ip);
+         (null === zp || gp.length < zp.length) && (zp = gp)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1094-L1190` → after: `L263-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L263-L267) · [Before (L1094-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1094-L1190)

```diff
-       let NT = fw(TT, TT.nodes());
-       NT = NT.slice(0, NT.length - 1), NT.forEach((NT => function(TT, wT, NT) {
-         let dT = TT.node(NT).parent,
-           yT = TT.edge(NT, dT);
-         yT.cutvalue = lw(TT, wT, NT)
-       }(TT, wT, NT)))
-     }
- 
-     function lw(TT, wT, NT) {
-       let dT = TT.node(NT).parent,
-         yT = !0,
-         rT = wT.edge(NT, dT),
-         xT = 0;
-       rT || (yT = !1, rT = wT.edge(dT, NT)), xT = rT.weight;
-       let YT = wT.nodeEdges(NT);
-       return YT && YT.forEach((rT => {
- ... (81 more removed lines; see GitHub link above)
+       const gp = new Map;
+       for (const Tp of pp) {
+         var Zp;
+         const pp = op(Tp);
+         gp.set(pp, [...null !== (Zp = gp.get(pp)) && void 0 !== Zp ? Zp : [], Tp])
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1192-L1196` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L269) · [Before (L1192-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1192-L1196)

```diff
-     };
-     var jw = Fw;
- 
-     function Pw(TT) {
-       kw(TT)
+       return [...gp.values()]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1198-L1253` → after: `L271-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L271-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L271-L292) · [Before (L1198-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1198-L1253)

```diff
-     var qw = function(TT) {
-       let wT = function(TT) {
-           let wT = {},
-             NT = 0;
- 
-           function dT(yT) {
-             let rT = NT;
-             TT.children(yT).forEach(dT), wT[yT] = {
-               low: rT,
-               lim: NT++
-             }
-           }
-           return TT.children(dw).forEach(dT), wT
-         }(TT),
-         NT = TT.graph();
-       if (!Array.isArray(NT.dummyChains)) return;
- ... (40 more removed lines; see GitHub link above)
+   },
+   9264: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       ShaderPackPublishForm: () => Vp
+     });
+     var Zp = gp(64),
+       Tp = gp(9230),
+       zp = gp(397),
+       Op = gp(5610),
+       Dp = gp(1875),
+       ap = gp(1954),
+       Bp = gp(2279),
+       Ip = gp(1437),
+       lp = gp(9269),
+       bp = gp(9278),
+       jp = gp(2011),
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1256-L1262` → after: `L295-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L295-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L295-L342) · [Before (L1256-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1256-L1262)

```diff
-       let wT = aT(TT, "root", {}, "_root"),
-         NT = function(TT) {
-           let wT = {};
- 
-           function NT(dT, yT) {
-             let rT = TT.children(dT);
-             rT && rT.length && rT.forEach((TT => NT(TT, yT + 1))), wT[dT] = yT
+       var op, gp, lp;
+       let {
+         existing: Cp,
+         onPublished: Vp
+       } = pp;
+       const {
+         t: Rp
+       } = (0, qp.D)(), {
+         userContext: Fp,
+         isUserContextUpdating: Ap
+       } = (0, Ip.d)(), [yp, sp] = (0, Zp.useState)(null), [Jp, Lp] = (0, Zp.useState)(0), [kp, Mp] = (0, Zp.useState)(null !== (op = null === Cp || void 0 === Cp ? void 0 : Cp.name) && void 0 !== op ? op : ""), np = (0, Zp.useRef)(kp), Xp = (0, Zp.useRef)(""), mp = pp => {
+         np.current = pp, Mp(pp)
+       }, [Wp, cp] = (0, Zp.useState)(null !== (gp = null === Cp || void 0 === Cp ? void 0 : Cp.description) && void 0 !== gp ? gp : ""), Gp = (0, Zp.useRef)(Wp), wp = (0, Zp.useRef)(""), Pp = pp => {
+         Gp.current = pp, cp(pp)
+       }, [Hp, Yp] = (0, Zp.useState)(!1), {
+         loading: xp,
+ ... (32 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1264-L1275` → after: `L344-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L344-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L344-L431) · [Before (L1264-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1264-L1275)

```diff
-           return TT.children(dw).forEach((TT => NT(TT, 1))), wT
-         }(TT),
-         dT = Object.values(NT),
-         yT = CT(Math.max, dT) - 1,
-         rT = 2 * yT + 1;
-       TT.graph().nestingRoot = wT, TT.edges().forEach((wT => TT.edge(wT).minlen *= rT));
-       let xT = function(TT) {
-         return TT.edges().reduce(((wT, NT) => wT + TT.edge(NT).weight), 0)
-       }(TT) + 1;
-       TT.children(dw).forEach((dT => {
-         sw(TT, wT, rT, xT, yT, NT, dT)
-       })), TT.graph().nodeRankFactor = rT
+         }), yp && (0, dp.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, dp.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: yp.pack.manifest.name
+           }), (0, dp.jsxs)("div", {
+             className: "ShaderPackPublishPackSize",
+             children: [Rp("shaderPackListing:sizeValue", {
+               kilobytes: String((0, rp.K)(yp.sourceBytes))
+             }), " \xb7", " ", Rp("shaderPackListing:filesValue", {
+               files: String(yp.pack.files.length)
+             })]
+           }), (0, dp.jsx)(vp, {
+             picked: yp
+           })]
+         }), !Cp && (0, dp.jsxs)(dp.Fragment, {
+ ... (72 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1278` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L434) · [Before (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1278)

```diff
-     function sw(TT, wT, NT, dT, yT, rT, xT) {
+     function vp(pp) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1280-L1303` → after: `L436-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L436-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L436-L469) · [Before (L1280-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1280-L1303)

```diff
-       let GT = TT.children(xT);
-       if (!GT.length) return void(xT !== wT && TT.setEdge(wT, xT, {
-         weight: 0,
-         minlen: NT
-       }));
-       let oT = JT(TT, "_bt"),
-         VT = JT(TT, "_bb"),
-         hT = TT.node(xT);
-       TT.setParent(oT, xT), hT.borderTop = oT, TT.setParent(VT, xT), hT.borderBottom = VT, GT.forEach((YT => {
-         var GT;
-         sw(TT, wT, NT, dT, yT, rT, YT);
-         let hT = TT.node(YT),
-           mT = hT.borderTop ? hT.borderTop : YT,
-           WT = hT.borderBottom ? hT.borderBottom : YT,
-           BT = hT.borderTop ? dT : 2 * dT,
-           FT = mT !== WT ? 1 : yT - (null != (GT = rT[xT]) ? GT : 0) + 1;
- ... (8 more removed lines; see GitHub link above)
+       let {
+         picked: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, qp.D)(), {
+         validation: Tp
+       } = gp;
+       if (null === Tp) return (0, dp.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: Zp("shaderPackListing:publishUnchecked")
+       });
+       if (!Tp.ok) {
+         const {
+           forWarnings: pp,
+           errors: op,
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1305-L1307` → after: `L471-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L471-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/152.js#L471-L488) · [Before (L1305-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/152.js#L1305-L1307)

```diff
-       })), TT.parent(xT) || TT.setEdge(wT, oT, {
-         weight: 0,
-         minlen: yT + (null != (YT = rT[xT]) ? YT : 0)
+       }
+       return (0, dp.jsxs)(dp.Fragment, {
+         children: [(0, dp.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, dp.jsx)(Dp.e, {
+             name: "circle-check"
+           }), " ", Zp("shaderPackListing:publishReady")]
+         }), (0, dp.jsx)(lp.h, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:offInStrict",
+           diagnostics: Tp.offInStrict,
+           t: Zp
+         }), (0, dp.jsx)(lp.h, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:notEveryBrowser",
+           diagnostics: null !== (op = Tp.warnings) && void 0 !== op ? op : [],
+ ... (2 more added lines; see GitHub link above)
```
