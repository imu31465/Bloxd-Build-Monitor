# Changed — Bundle Modifications Report (Part 014 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `14 / 76` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (126 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 117. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2845-L2871` → after: `L1623-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1623-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/192.js#L1623-L1625) · [Before (L2845-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/192.js#L2845-L2871)

```diff
-     var Lt = ht(64),
-       Rt = ht(1330),
-       At = ht.n(Rt),
-       bt = ht(2444),
-       Ut = ht(3896),
-       Gt = ht(1472),
-       et = ht(1504);
- 
-     function kt() {
-       const tt = (0, bt.i)("hiddenPlayerNames");
-       return (0, Lt.useCallback)((pt => "" === pt ? "" : (0, Gt.g)(pt, tt)), [tt])
-     }
- 
-     function mt(tt) {
-       var pt;
-       let {
- ... (11 more removed lines; see GitHub link above)
+     var mr = or(25);
+     const xr = "touchSprintChanged";
+     let Vr = !0;
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2874` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/192.js#L1628) · [Before (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/192.js#L2874)

```diff
-       return (0, bt.h)("connectedGame", (tt => tt.replay))
+       return Vr
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2878-L2895` → after: `L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/192.js#L1632) · [Before (L2878-L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/192.js#L2878-L2895)

```diff
-       let {
-         icon: pt,
-         value: ht,
-         label: Lt,
-         gold: Rt = !1
-       } = tt;
-       return (0, et.jsxs)("div", {
-         className: "MatchStat",
-         children: [(0, et.jsxs)("b", {
-           className: At()("FullyFancyText", {
-             Gold: Rt
-           }),
-           children: [pt, ht]
-         }), (0, et.jsx)("span", {
-           className: "SmallTextBold",
-           children: Lt
- ... (2 more removed lines; see GitHub link above)
+       rr !== Vr && (Vr = rr, mr.l.Un(xr, rr))
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2898-L2922` → after: `L1635-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1635-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/192.js#L1635-L1636) · [Before (L2898-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/192.js#L2898-L2922)

```diff
-     function ft(tt) {
-       let {
-         children: pt
-       } = tt;
-       return (0, et.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: pt
-       })
-     }
-   },
-   43714: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => At
-     });
-     var Lt = ht(64),
-       Rt = ht(3981);
- ... (9 more removed lines; see GitHub link above)
+     function Rr(rr, Wr) {
+       return null !== rr && null !== Wr && rr > Wr
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2925-L2932` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/192.js#L1639) · [Before (L2925-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/192.js#L2925-L2932)

```diff
-   43706: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => At,
-       g: () => bt
-     });
-     var Lt = ht(64);
-     const Rt = 3e3;
- 
+   11297: (rr, Wr, or) => {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2934` → after: `L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/192.js#L1641) · [Before (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/192.js#L2934)

```diff
-       return tt >= pt - Rt
+       return !rr.hidden && (Wr || !rr.isRewardedAd)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2937-L2946` → after: `L1644-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1644-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/192.js#L1644-L1645) · [Before (L2937-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/192.js#L2937-L2946)

```diff
-     function bt(tt, pt) {
-       var ht;
-       const Rt = (0, Lt.useRef)(performance.now()),
-         bt = (0, Lt.useRef)(pt);
-       !pt && bt.current && (Rt.current = performance.now()), bt.current = pt;
-       const Ut = (0, Lt.useRef)(null);
-       return tt && At(tt.at, Rt.current) && (Ut.current = {
-         diedAt: Rt.current,
-         wire: tt.wire
-       }), (null === (ht = Ut.current) || void 0 === ht ? void 0 : ht.diedAt) === Rt.current ? Ut.current.wire : null
+     function xr(rr) {
+       return "object" === typeof rr ? rr.option : rr
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2960-L2980` → after: `L1649-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1649-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/192.js#L1649-L1655) · [Before (L2960-L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/192.js#L2960-L2980)

```diff
-       (0, Lt.useLayoutEffect)((() => {
-         if (!tt || null === pt) return;
-         let ht = null;
-         const Lt = tt => {
-             ht = tt, null === tt ? document.body.style.removeProperty(bt) : document.body.style.setProperty(bt, `${tt}px`)
-           },
-           Gt = () => {
-             var pt;
-             const bt = document.querySelector(".InGameUi .Killfeed");
-             if (!bt) return void Lt(null);
-             const Gt = Ut * (0, At.getRemInPx)(),
-               et = bt.getBoundingClientRect().top - (null !== (pt = ht) && void 0 !== pt ? pt : Gt);
-             Lt(Math.max(Math.ceil(Gt), Math.ceil(tt.getBoundingClientRect().bottom + Rt.c - et)))
-           },
-           et = new ResizeObserver(Gt);
-         et.observe(tt);
- ... (5 more removed lines; see GitHub link above)
+       var or;
+       if ("dropdown" === (null === (or = rr.userInput) || void 0 === or ? void 0 : or.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
+         for (const or of rr.userInput.dropdownOptions)
+           if (xr(or) === Wr) return "object" === typeof or ? or.cost : rr.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", rr, "input:", Wr)
+       }
+       return rr.cost
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2989-L2998` → after: `L1658-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1658-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/192.js#L1658-L1661) · [Before (L2989-L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/192.js#L2989-L2998)

```diff
-     function Rt(tt) {
-       const [pt, ht] = (0, Lt.useReducer)((tt => tt + 1), 0);
-       (0, Lt.useEffect)((() => {
-         const pt = tt - performance.now();
-         if (0 === tt || pt <= 0) return;
-         const Lt = window.setTimeout(ht, Math.ceil(pt));
-         return () => {
-           window.clearTimeout(Lt)
-         }
-       }), [tt, pt])
+     function Zr(rr, Wr, or) {
+       var mr;
+       const xr = null !== (mr = or.excludedPlayers) && void 0 !== mr ? mr : [Wr];
+       return rr.filter((rr => !xr.includes(rr)))
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L3004-L3017` → after: `L1667-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L1667-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/192.js#L1667-L1668) · [Before (L3004-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/192.js#L3004-L3017)

```diff
-       h: () => At,
-       i: () => bt,
-       k: () => Lt,
-       l: () => Rt
-     });
-     const Lt = "lobbyMapVote";
- 
-     function Rt(tt, pt) {
-       const ht = tt.reduce(((tt, pt) => tt + pt[5]), 0);
-       return 0 === ht ? 0 === tt.length ? 0 : Math.round(100 / tt.length) : Math.round(tt[pt][5] / ht * 100)
-     }
-     const At = "lobbyMapAdd",
-       bt = "lobbyMapAddShown",
-       Ut = "addMapToVote"
+       e: () => mr
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/193.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/193.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081)

#### 1. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193, 259];
+ export const ids = [193];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L4-L20` → after: `L4-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/193.js#L4-L32) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/193.js#L4-L20)

```diff
-   40213: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Kt,
-       e: () => Ot,
-       g: () => ft
-     });
-     var Lt = ht(1330),
-       Rt = ht.n(Lt),
-       At = ht(4129),
-       bt = ht(40227),
-       Ut = ht(40247),
-       Gt = ht(1418),
-       et = ht(40222),
-       kt = ht(40239),
-       mt = ht(1504);
- 
- ... (1 more removed lines; see GitHub link above)
+   40486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Ur,
+       d: () => Dr,
+       h: () => Er,
+       j: () => Kr,
+       k: () => Sr,
+       n: () => pr,
+       r: () => zr
+     });
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L22-L23` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/193.js#L34) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/193.js#L22-L23)

```diff
-         achievementKey: pt,
-         unlockedAt: ht
+         show: or
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L25-L37` → after: `L36-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L36-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/193.js#L36-L90) · [Before (L25-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/193.js#L25-L37)

```diff
-       const {
-         t: Lt,
-         selectedLanguage: Rt
-       } = (0, Gt.A)(), Ut = (0, At.k)(pt), Tt = bt.g.getDefinition(pt);
-       if (!Ut || !Tt) return null;
-       const Ot = null === ht ? Tt.title : `${Tt.title}\n${Lt("achievements:unlockedOn",{date:(0,kt.d)(Rt.code,ht)})}`;
-       return (0, mt.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Ot,
-         children: (0, mt.jsx)(et.e, {
-           scope: Ut.scope,
-           id: Ut.name,
-           locked: !1
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
+       return (0, gr.useEffect)((() => {
+         var rr;
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
+         showing: or,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Rr || void 0 === Rr ? void 0 : Rr.content
+       })
+     }
+     const Br = new Map;
+ 
+     function Nr(rr) {
+       let Wr = Br.get(rr);
+       return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L41-L43` → after: `L94-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L94-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/193.js#L94-L102) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/193.js#L41-L43)

```diff
- 
-     function Ot(tt) {
-       var pt;
+   },
+   37380: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Vr
+     });
+     var mr = or(6273),
+       xr = or(6278);
+ 
+     function Vr(rr) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L45-L46` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/193.js#L104-L109) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/193.js#L45-L46)

```diff
-         unlock: ht,
-         onPick: Lt
+         children: Wr,
+         showing: or,
+         globallyUniqueKey: Vr,
+         alwaysMountChildren: Zr = !1,
+         doGameplayStartStopOnShow: dr = !0,
+         keepsMovement: Rr = !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L48-L182` → after: `L111-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L111-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/193.js#L111-L338) · [Before (L48-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/193.js#L48-L182)

```diff
-       const {
-         t: Rt
-       } = (0, Gt.A)(), At = null === ht.achKey ? null : bt.g.getDefinition(ht.achKey);
-       if (null !== ht.achKey && !At) return null;
-       const Ut = null !== ht.achKey ? (0, mt.jsx)(Tt, {
-         achievementKey: ht.achKey,
-         unlockedAt: ht.achUnlockedAt
-       }) : (0, mt.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Rt("achievements:secretTitle"),
-         children: (0, mt.jsx)(rt, {
-           scope: ht.achScope
-         })
-       });
-       return Lt ? (0, mt.jsx)("button", {
-         type: "button",
- ... (119 more removed lines; see GitHub link above)
+       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
+     }
+   },
+   37595: (rr, Wr, or) => {
+     or.d(Wr, {
+       A: () => Lr,
+       E: () => Sr,
+       G: () => ar,
+       e: () => Dr,
+       h: () => zr,
+       k: () => Nr,
+       o: () => Ur,
+       p: () => Rr,
+       q: () => gr,
+       r: () => Xr,
+       u: () => nr,
+ ... (212 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L184-L240` → after: `L340-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L340-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/193.js#L340-L499) · [Before (L184-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/193.js#L184-L240)

```diff
-       return (0, Ot.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, Ot.jsxs)("div", {
-           className: "PlayerAchievementsCabinetHeader",
-           children: [(0, Ot.jsx)("span", {
-             className: "PlayerAchievementsCabinetTitle",
-             children: Ut("achievements:playerAchievements", {
-               name: pt
-             })
-           }), ft && (0, Ot.jsx)(bt.b, {
-             level: ft.level
-           })]
-         }), "loading" === ht.status && (0, Ot.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === ht.status || Tt && !ft) && (0, Ot.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
- ... (41 more removed lines; see GitHub link above)
+     class Vr {
+       constructor(rr, Wr, or) {
+         this.style = rr, this.capacity = Wr, this.half = or, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+       }
+       emit(rr, Wr, or) {
+         var mr;
+         let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+         if (or === this.lastFrame) return !1;
+         if (this.lastFrame = or, this.hidden) return !0;
+         this.particles && !this.particles.isLive() && this.dispose();
+         const Vr = null !== (mr = this.particles) && void 0 !== mr ? mr : this.make(rr, Wr, or);
+         return Vr && (Vr.moveTo(Wr, this.half), Vr.emit(xr)), !0
+       }
+       make(rr, Wr, or) {
+         if (or - this.failedFrame < this.retryFrames && or >= this.failedFrame) return null;
+         const Vr = rr.createParticles(function(rr, Wr) {
+ ... (144 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L242-L462` → after: `L501-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L501-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/193.js#L501-L514) · [Before (L242-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/193.js#L242-L462)

```diff
-           children: [1 === Gt ? Lt("achievements:profileClaimOne") : Lt("achievements:profileClaimMany", {
-             count: Gt.toLocaleString(bt)
-           }), ...null === kt ? [] : [kt]].join(" \xb7 ")
-         }), Ut.failed && (0, Ot.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: Lt("achievements:claimFailed")
-         }), null !== mt && (0, Ot.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: mt
-         })]
-       })
-     }
- 
-     function Bt(tt) {
-       let {
-         player: pt,
- ... (205 more removed lines; see GitHub link above)
+           minLifeTime: Zr[0] / xr.b,
+           maxLifeTime: Zr[1] / xr.b,
+           minEmitPower: 1.1 * xr.b * .8,
+           maxEmitPower: 1.1 * xr.b * 1.2,
+           minSize: .05,
+           maxSize: .13,
+           gravity: [0, 0, 0],
+           dir1: [-.3, -1, -.3],
+           dir2: [dr, -1, dr],
+           colorGradients: Vr([245, 250, 255], .9, .12, .85),
+           blendMode: mr.e.Standard
+         },
+         prefill: !0,
+         roofThickness: 4
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L464-L534` → after: `L516-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L516-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/193.js#L516-L586) · [Before (L464-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/193.js#L464-L534)

```diff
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
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
-       },
-       death: {
- ... (55 more removed lines; see GitHub link above)
+       gr = [.9, 1.2],
+       Xr = [.04, .1],
+       nr = {
+         box: {
+           half: 16,
+           low: -2,
+           high: 14
+         },
+         desktop: {
+           capacity: 1200,
+           perS: 900
+         },
+         touch: {
+           capacity: 480,
+           perS: 360
+         },
+ ... (55 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/194.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/194.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L20` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L4) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L20)

```diff
-   43409: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => At,
-       c: () => bt
-     });
-     var Lt = ht(26);
-     let Rt = !1;
- 
-     function At() {
-       return Rt
-     }
- 
-     function bt(tt) {
-       Rt !== tt && (Rt = tt, Lt.m.bm("replayViewer|videoExportChanged"))
-     }
-   },
- ... (1 more removed lines; see GitHub link above)
+   40486: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L23` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L8-L9) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L23)

```diff
-       g: () => Ut,
+       h: () => Er,
+       j: () => Kr,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L25-L26` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L11-L12) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L25-L26)

```diff
-       l: () => Gt,
-       n: () => ot
+       n: () => pr,
+       r: () => zr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L28-L90` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L14-L22) · [Before (L28-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L28-L90)

```diff
-     var Lt = ht(732),
-       Rt = ht(2187),
-       At = ht(7145);
-     class bt {
-       constructor(tt, pt) {
-         this.width = tt, this.capacity = pt, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(tt * pt)
-       }
-       push(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const ht = this.data,
-           Lt = this.next * this.width;
-         for (let Rt = 0; Rt < this.width; Rt++) ht[Lt + Rt] = tt[pt + Rt];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (47 more removed lines; see GitHub link above)
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+       gr = or(68),
+       Xr = or(79),
+       nr = or(1425);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L92-L196` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L24-L28) · [Before (L92-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L92-L196)

```diff
-     function it(tt) {
-       return "js" === tt ? kt.jsClient : kt.wasmClient
-     }
-     class qt {
-       constructor() {
-         this.steps = new bt(Ut, mt), this.events = new bt(Ot.length, mt), this.frames = new bt(rt.length, mt), this.cameraSets = new bt(At.e, 256), this.changes = new bt(Kt.length, 256)
-       }
-     }
-     const ot = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(Ot.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(tt, pt) {
- ... (89 more removed lines; see GitHub link above)
+     function Sr() {
+       var rr;
+       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
+         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L216-L220` → after: `L32-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L32-L45) · [Before (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L216-L220)

```diff
-       return (0, At.u)(tt).toFixed(1)
-     }
- 
-     function Gt(tt, pt) {
-       return `camera set by ${bt.get(tt[pt+1])}: heading ${`${Ut(tt[pt+2])} -> ${Ut(tt[pt+4])}`} deg, pitch ${`${Ut(tt[pt+3])} -> ${Ut(tt[pt+5])}`} deg, at ${tt[pt].toFixed(1)} ms`
+       var Wr;
+       let {
+         show: or
+       } = rr;
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
+       return (0, gr.useEffect)((() => {
+         var rr;
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
+         showing: or,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Rr || void 0 === Rr ? void 0 : Rr.content
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L222-L223` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L47) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L222-L223)

```diff
-     var et = ht(40282);
-     const kt = 2;
+     const Br = new Map;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L226` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L50-L51) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L226)

```diff
-       return Number.isFinite(tt) ? String(Math.round(10 * tt) / 10) : String(tt)
+       let Wr = Br.get(rr);
+       return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L230-L316` → after: `L55-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L55-L63) · [Before (L230-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L230-L316)

```diff
-       return Number.isFinite(tt) ? tt.toFixed(1) : String(tt)
-     }
-     class Ot {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.uE = 0, this.pastLimit = 0, this.lockSkips = 0, this.WK = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.uE > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
-       }
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
-       }
-       hasEvent() {
- ... (71 more removed lines; see GitHub link above)
+       let {
+         placement: Wr = "bottom"
+       } = rr;
+       const or = (0, gr.useRef)(null);
+       return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
+         ref: or,
+         id: `clientGameHud-${Wr}`,
+         style: {
+           display: "contents"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L318-L370` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L65) · [Before (L318-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L318-L370)

```diff
-       }
-       start(tt, pt) {
-         if (et.n.start(tt, null !== document.pointerLockElement), this.takes = pt, this.topicOn) {
-           const {
-             screen: pt
-           } = window;
-           (0, Rt.j)("look", `start: ${tt} client, dpr ${window.devicePixelRatio}, screen ${pt.width}x${pt.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
-         }
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-               capture: !0,
-               passive: !0
-             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
-             for (const tt of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(tt, this.onPointer, {
-               capture: !0,
-               passive: !0
- ... (37 more removed lines; see GitHub link above)
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L375-L376` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L69) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L375-L376)

```diff
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return ft ??= new rt, ft.start(tt, pt), ft.record
+       return (0, Rr.h)(Nr(rr))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L379-L381` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L72-L78) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L379-L381)

```diff
-     function it() {
-       var tt;
-       null === (tt = ft) || void 0 === tt || tt.endTake()
+     function Dr(rr) {
+       let {
+         children: Wr,
+         placement: or = "bottom"
+       } = rr;
+       const mr = zr(or);
+       return mr ? (0, Xr.createPortal)(Wr, mr) : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L385-L425` → after: `L83-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L83-L90) · [Before (L385-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L385-L425)

```diff
-       var tt;
-       null === (tt = ft) || void 0 === tt || tt.droppedCopy()
-     }
-     async function ot(tt) {
-       var pt;
-       null === (pt = ft) || void 0 === pt || pt.takeRecords();
-       const {
-         clientHintsRead: Lt,
-         debugDeviceLines: Rt
-       } = await ht.e(38).then((() => ht(37132)));
-       await Lt, et.n.save({
-         ...tt,
-         device: Rt()
-       })
-     }
-   },
- ... (25 more removed lines; see GitHub link above)
+       const rr = (0, Rr.h)(pr);
+       return (0, nr.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === rr ? void 0 : {
+           "--top-hud-floor": `${rr}px`
+         },
+         children: (0, nr.jsx)(Ur, {
+           placement: "topCentre"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L427-L464` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L92) · [Before (L427-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L427-L464)

```diff
-       }
-       onInitialInfo(tt, pt) {
-         this.graceMs = tt, this.sessionBased = pt
-       }
-       canHoldSeat() {
-         return this.graceMs > 0 && !this.ended
-       }
-       isResuming() {
-         return "connected" !== this.controller.phase
-       }
-       onConnectionLost(tt) {
-         this.ended || this.controller.onConnectionLost(tt, this.graceMs)
-       }
-       onResuming() {
-         this.ended || this.controller.onResuming()
-       }
- ... (22 more removed lines; see GitHub link above)
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L467` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L95) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L467)

```diff
-   43376: (tt, pt, ht) => {
+   37380: (rr, Wr, or) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L471-L546` → after: `L99-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L99-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L99-L111) · [Before (L471-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L471-L546)

```diff
-     var Lt = ht(41887);
-     class Rt {
-       constructor(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.onSilent = tt, this.now = pt, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
-           var tt;
-           const pt = this.now(),
-             ht = pt - this.lastCheckAt <= 2e3;
-           this.lastCheckAt = pt;
-           const Rt = "visible" === document.visibilityState;
-           !Rt || ht && this.wasVisible || (this.resumedAt = pt), this.wasVisible = Rt, Rt && null !== (tt = Lt.e.serverSilenceExcused) && void 0 !== tt && tt.call(Lt.e) ? this.lastHeardAt = pt : Rt && pt - this.lastHeardAt > 12e3 && pt - this.resumedAt > 2e3 && this.onSilent()
-         }, this.lastHeardAt = pt(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
-       }
-       heard() {
-         this.lastHeardAt = this.now()
-       }
- ... (60 more removed lines; see GitHub link above)
+     var mr = or(6273),
+       xr = or(6278);
+ 
+     function Vr(rr) {
+       let {
+         children: Wr,
+         showing: or,
+         globallyUniqueKey: Vr,
+         alwaysMountChildren: Zr = !1,
+         doGameplayStartStopOnShow: dr = !0,
+         keepsMovement: Rr = !1
+       } = rr;
+       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L549` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L114) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L549)

```diff
-   43379: (tt, pt, ht) => {
+   37595: (rr, Wr, or) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L551-L552` → after: `L116-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L116-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L116-L128) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L551-L552)

```diff
-       c: () => Tt,
-       f: () => kt
+       A: () => Lr,
+       E: () => Sr,
+       G: () => ar,
+       e: () => Dr,
+       h: () => zr,
+       k: () => Nr,
+       o: () => Ur,
+       p: () => Rr,
+       q: () => gr,
+       r: () => Xr,
+       u: () => nr,
+       x: () => pr,
+       z: () => Kr
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L554-L559` → after: `L130-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L130-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L130-L138) · [Before (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L554-L559)

```diff
-     var Lt = ht(864),
-       Rt = ht(2270),
-       At = ht(1434),
-       bt = ht(11613);
-     const Ut = [250, 500, 1e3, 2e3, 1250],
-       Gt = 406;
+     var mr = or(68),
+       xr = or(4571),
+       Vr = or(4074),
+       Zr = or(25),
+       dr = or(5974);
+     const Rr = 8,
+       gr = "InGameHeaderContainer",
+       Xr = "TopRightElements",
+       nr = "TopRightAlerts";
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L562-L577` → after: `L141-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L141-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L141-L157) · [Before (L562-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L562-L577)

```diff
-       if ("object" !== typeof tt || null === tt) return !1;
-       const {
-         code: pt,
-         message: ht
-       } = tt, Rt = Lt.c.duplicateLobbyNameError;
-       return (pt === Rt.code || pt === Gt) && (ht === Rt.text || ht === Rt.text + Lt.j)
-     }
-     async function kt(tt, pt) {
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt.d;
-       for (let Rt = 0;; Rt++) {
-         let bt;
-         (0, At.s)(pt);
-         try {
-           return await tt()
-         } catch (Lt) {
-           if (bt = Ut[Rt], void 0 === bt || !et(Lt)) throw Lt
+       const [Wr] = (0, xr.e)(), [or, Vr] = (0, mr.useState)(!1);
+       return (0, mr.useLayoutEffect)((() => {
+         if (!rr) return;
+         const Wr = document.querySelector(`.${gr}`),
+           or = document.querySelector(`.${Xr}`),
+           mr = () => {
+             const mr = rr.getBoundingClientRect(),
+               xr = Wr ? Wr.getBoundingClientRect().right : 0,
+               Zr = or ? or.getBoundingClientRect().left : window.innerWidth,
+               dr = mr.left < xr + Rr,
+               gr = mr.right > Zr - Rr;
+             Vr(dr || gr)
+           };
+         mr();
+         const xr = new ResizeObserver(mr);
+         return xr.observe(rr), Wr && xr.observe(Wr), or && xr.observe(or), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L579-L580` → after: `L159-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L159-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L159-L171) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L579-L580)

```diff
-         await ht(bt, pt)
-       }
+       }), [rr, Wr]), or
+     }
+     const Er = `.InGameUi .${gr}`,
+       Br = [Er, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       Nr = `.InGameUi .${Xr}`,
+       Ur = `${Nr} .${dr.c}`,
+       zr = "cornerPushed",
+       Dr = 1e3;
+ 
+     function pr(rr, Wr, or) {
+       for (const mr of or) Wr.includes(mr) || rr.observe(mr);
+       for (const mr of Wr) or.includes(mr) || rr.unobserve(mr);
+       return or
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L584-L587` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L174-L175) · [Before (L584-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L584-L587)

```diff
-     function Tt(tt) {
-       if (et(tt)) return !0;
-       const pt = (0, bt.f)(tt);
-       return "number" === typeof pt && mt.has(pt)
+     function Kr(rr, Wr) {
+       return lr(rr).some((rr => Qr(rr, Wr)))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L597-L611` → after: `L178-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L178-L182) · [Before (L597-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L597-L611)

```diff
-     function Rt(tt) {
-       if (!tt.startsWith("{")) return tt;
-       let pt;
-       try {
-         pt = JSON.parse(tt)
-       } catch {
-         return tt
-       }
-       return function(tt) {
-         if (null === (0, Lt.$e)(tt)) return !1;
-         const {
-           params: pt
-         } = tt;
-         return void 0 === pt || "object" === typeof pt && null !== pt && Object.values(pt).every((tt => "string" === typeof tt))
-       }(pt) ? pt : tt
+     function Lr(rr, Wr) {
+       return lr(rr).some((rr => {
+         var or;
+         return rr.getBoundingClientRect().bottom > Wr.top && 0 !== (null === (or = rr.closest(`.${dr.h}-exit`)) || void 0 === or ? void 0 : or.getBoundingClientRect().height) && Qr(rr, Wr)
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L617` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L186) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L617)

```diff
-       return (0, At.w)(bt.f.get().getCurrentLanguageCode(), tt.translationKey, tt.params)
+       return Array.from(rr.querySelectorAll(`:scope > .${dr.h} .NotificationToast`))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L620-L622` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L189-L192) · [Before (L620-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L620-L622)

```diff
-     function Gt(tt) {
-       const pt = Rt(tt);
-       return "string" === typeof pt ? pt : Ut(pt)
+     function Qr(rr, Wr) {
+       const or = rr.getBoundingClientRect(),
+         mr = new DOMMatrixReadOnly(getComputedStyle(rr).transform).m41;
+       return or.width > 0 && Wr.left < or.right - mr + Rr && Wr.right > or.left - mr - Rr
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L626-L630` → after: `L201-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L201-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L201-L219) · [Before (L626-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L626-L630)

```diff
-       const pt = Rt(tt);
-       return "string" === typeof pt ? pt : Ut({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: Ut(pt)
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
+         or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [dr, gr] = (0, mr.useState)(Fr), Xr = (0, mr.useRef)(null);
+       return (0, mr.useLayoutEffect)((() => {
+         if (!rr) return;
+         const mr = new ResizeObserver((() => {
+           lr()
+         }));
+         mr.observe(rr), Wr && Wr !== rr && mr.observe(Wr);
+         let dr = [],
+           Sr = null;
+ 
+         function zr(rr, Wr, or) {
+           gr((mr => mr.top === rr && mr.bottom === Wr && mr.belowToasts === or ? mr : {
+             top: rr,
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L632` → after: `L221-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L221-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L221-L263) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L632)

```diff
-       })
+ 
+         function Lr(rr) {
+           var or, mr;
+           const xr = null !== (or = null === Wr || void 0 === Wr || null === (mr = Wr.offsetParent) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== or ? or : 0;
+           return Math.ceil(rr + Rr / 2) - Math.round(xr)
+         }
+ 
+         function lr() {
+           var Wr;
+           const Vr = rr.getBoundingClientRect(),
+             Zr = Math.ceil(Vr.bottom),
+             gr = function() {
+               var rr, Wr;
+               const or = Br.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
+               Sr = xr ? document.querySelector(Ur) : null;
+               const Vr = null === (rr = Sr) || void 0 === rr ? void 0 : rr.closest(Nr),
+ ... (27 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L635` → after: `L266-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L266-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L266-L286) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L635)

```diff
-   40510: (tt, pt, ht) => {
+   11231: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr,
+       f: () => xr
+     });
+     let mr = null;
+     const xr = function(rr) {
+         const Wr = {
+           cycle: rr,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return mr = Wr, () => {
+           mr === Wr && (mr = null)
+         }
+       },
+       Vr = () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L642-L652` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L296-L298) · [Before (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L642-L652)

```diff
-     var Lt = ht(432),
-       Rt = ht(1033),
-       At = ht(1040),
-       bt = ht(39);
-     const Ut = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       Gt = "playSessionGameNameWithVariation",
-       et = "wasMatchmakePlayer";
+     const mr = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       xr = [0, 1, 2, 0, 2, 3],
+       Vr = [4, 5];
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L654-L656` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L300-L301) · [Before (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L654-L656)

```diff
-     function kt() {
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
-       (0, At.l)(tt, Ut)
+     function Zr(rr, Wr, or, mr, xr) {
+       for (let Zr = 0; Zr < 6; Zr++) Vr.includes(Zr) === xr && Er(rr, Wr, or, mr, Zr)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L659-L660` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L304-L305) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L659-L660)

```diff
-     function mt() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).setItem(et, !0)
+     function dr(rr, Wr, or, mr) {
+       for (let xr = 0; xr < 6; xr++) Er(rr, Wr, or, mr, xr)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L663-L665` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L308-L318) · [Before (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L663-L665)

```diff
-     function Tt() {
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
-       return (0, At.e)(tt, Ut)
+     function Rr(rr, Wr, or, mr, xr) {
+       for (let Vr = 0; Vr < 3; Vr++) {
+         const [Zr, Rr] = [(Vr + 1) % 3, (Vr + 2) % 3];
+         for (const gr of [-1, 1])
+           for (const Xr of [-1, 1]) {
+             const nr = [or[0], or[1], or[2]];
+             nr[Zr] += gr * mr[Zr] / 2, nr[Rr] += Xr * mr[Rr] / 2;
+             const Sr = [xr, xr, xr];
+             Sr[Vr] = mr[Vr] + xr, dr(rr, Wr, nr, Sr)
+           }
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L668-L688` → after: `L321-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L321-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L321-L382) · [Before (L668-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L668-L688)

```diff
-     function Ot(tt) {
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.h;
-       const ht = (0, At.e)(pt, Ut),
-         kt = function(tt) {
-           const pt = tt.getItem(Gt);
-           return "string" !== typeof pt ? null : pt
-         }(pt),
-         mt = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).getItem(et)
-         }(pt);
-       let Tt;
-       return Tt = null !== ht && null !== kt && (0, At.h)(pt, Ut) && function(tt, pt, ht) {
-           const Rt = (0, Lt.gc)(tt),
-             At = (0, Lt.gc)(pt),
-             bt = (0, Lt._b)(tt),
-             Ut = (0, Lt._b)(pt);
- ... (5 more removed lines; see GitHub link above)
+     function gr(rr, Wr, or, Vr, Zr) {
+       for (let dr = 0; dr < 6; dr++)
+         for (const Rr of [0, 1]) {
+           const [gr, Xr, nr] = [Rr + 2, Rr + 1, (Rr + 3) % 4], Sr = rr.length / 3;
+           for (const [Wr, xr] of [
+               [Rr, Xr],
+               [gr, Xr],
+               [gr, nr],
+               [Rr, nr]
+             ])
+             for (let Rr = 0; Rr < 3; Rr++) {
+               const gr = mr[3 * (4 * dr + Wr) + Rr],
+                 Xr = mr[3 * (4 * dr + xr) + Rr];
+               rr.push((gr + (Xr - gr) * Zr) * Vr / 2 + or[Rr])
+             }
+           for (const rr of xr) Wr.push(Sr + rr)
+ ... (46 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L691` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L385) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L691)

```diff
-   40506: (tt, pt, ht) => {
+   64069: (rr, Wr, or) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L696-L715` → after: `L389-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L389-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L389-L396) · [Before (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L696-L715)

```diff
-     var Lt = ht(741),
-       Rt = ht(131),
-       At = ht(991),
-       bt = ht(732),
-       Ut = ht(3636),
-       Gt = ht(432),
-       et = ht(743),
-       kt = ht(1026),
-       mt = ht(1056),
-       Tt = ht(6429),
-       Ot = ht(97),
-       rt = ht(781),
-       ft = ht(2169),
-       Kt = ht(764),
-       it = ht(40510),
-       qt = ht(39),
- ... (4 more removed lines; see GitHub link above)
+     var mr = or(64064);
+     const xr = 5,
+       Vr = [0, 0, 0],
+       Zr = {
+         x: 0,
+         y: 0,
+         distSq: 0
+       };
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L717-L719` → after: `L398-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L398-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L398-L404) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L717-L719)

```diff
-     function Bt() {
-       var tt, pt;
-       return [...null !== (tt = navigator.languages) && void 0 !== tt ? tt : [null !== (pt = navigator.language) && void 0 !== pt ? pt : "none"], "EN-gb"]
+     function dr(rr, Wr, or, dr, Rr, gr) {
+       let [Xr, nr, Sr] = dr;
+       const Er = (Xr + .5 - or[0]) ** 2 + (nr - or[1]) ** 2 + (Sr + .5 - or[2]) ** 2;
+       let Br = null;
+       Er <= gr ** 2 && (Vr[0] = Xr + .5, Vr[1] = nr + Rr, Vr[2] = Sr + .5, Br = Wr.projectWorldPosToViewport(Vr));
+       const Nr = null !== Br && Br.x > -xr && Br.x < 100 + xr && Br.y > -xr && Br.y < 100 + xr;
+       return (0, mr.h)(rr, !Nr), Nr ? (Zr.x = Br.x, Zr.y = Br.y, Zr.distSq = Er, Zr) : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L721-L773` → after: `L406-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L406-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L406-L415) · [Before (L721-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L721-L773)

```diff
- 
-     function Dt(tt, pt, ht, Dt, Mt) {
-       const Ct = (0, Lt.j)(pt) ? (0, Lt.o)(pt) : null,
-         jt = tt.isLoggedIn() && void 0 !== (0, Rt.b)(At.l, rt.siteUsed) ? (0, It.f)() : null,
-         {
-           review: lt
-         } = (0, Yt.d)(),
-         Xt = {
-           cookies: (0, ft.getAllCookiesForGameNameWithVariation)(pt),
-           isMobile: (0, Ot.isMobile)(),
-           isUsingCustomGameTexturePack: null !== Ct && Mt(Ct),
-           generalCookies: {
-             joinDiscord: !!qt.g.getItem("DiscordPressed"),
-             newGo: Tt.e,
-             ...tt.getMetricsCookies(),
-             trafficCode: Dt,
- ... (37 more removed lines; see GitHub link above)
+   },
+   40055: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr,
+       h: () => Vr
+     });
+     var mr = or(68);
+     class xr {
+       constructor() {
+         this.value = null, this.listeners = new Set
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L777` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L445) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L777)

```diff
-   43400: (tt, pt, ht) => {
+   64064: (rr, Wr, or) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L779-L780` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L447-L448) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L779-L780)

```diff
-       e: () => Ot,
-       f: () => Tt
+       d: () => Zr,
+       h: () => Vr
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L782-L787` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L450) · [Before (L782-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L782-L787)

```diff
-     const Lt = "ue:",
-       Rt = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
-       At = "[A-Za-z0-9]{1,24}",
-       bt = 15,
-       Ut = new RegExp(`^${At}$`);
-     new RegExp(`^${Lt}(${[...Rt,"other"].join("|")}):(?:n|k(${At})|b(0|[1-9][0-9]?)):([01])([01])$`);
+     const mr = new WeakMap;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L789-L792` → after: `L452-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L452-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L452-L458) · [Before (L789-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L789-L792)

```diff
-     function Gt(tt, pt, ht, At, Gt) {
-       const et = "string" === typeof tt && Rt.includes(tt) ? tt : "other";
-       let kt = "n";
-       return "string" === typeof pt ? kt = Ut.test(pt) ? `k${pt}` : "n" : "number" === typeof ht && Number.isInteger(ht) && ht >= 0 && ht <= bt && (kt = `b${ht}`), `${Lt}${et}:${kt}:${At?1:0}${Gt?1:0}`
+     function xr(rr) {
+       let Wr = mr.get(rr);
+       return Wr || (Wr = {
+         hidden: rr.hidden,
+         x: NaN,
+         y: NaN
+       }, mr.set(rr, Wr)), Wr
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L798-L803` → after: `L461-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L461-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L461-L463) · [Before (L798-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L798-L803)

```diff
-     function Tt(tt) {
-       const pt = tt instanceof Element && tt !== document.body && tt !== document.documentElement && !(0, et.l)(tt) && !tt.closest("#root");
-       return {
-         editable: (0, kt.d)(tt),
-         outsideView: pt
-       }
+     function Vr(rr, Wr) {
+       const or = xr(rr);
+       or.hidden !== Wr && (or.hidden = Wr, rr.hidden = Wr)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L806-L817` → after: `L466-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L466-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/194.js#L466-L468) · [Before (L806-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/194.js#L806-L817)

```diff
-     function Ot(tt) {
-       return mt ??= function(tt) {
-         try {
-           const {
-             editable: pt,
-             outsideView: ht
-           } = Tt(tt.target), Lt = tt;
-           return Gt(tt.type, Lt.code, Lt.button, pt, ht)
-         } catch {
-           return Gt(null, null, null, !1, !1)
-         }
-       }(tt), mt
+     function Zr(rr, Wr, or) {
+       const mr = xr(rr);
+       mr.x === Wr && mr.y === or || (mr.x = Wr, mr.y = or, rr.style.translate = `${Wr}vw ${or}vh`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/195.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/195.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359)

#### 1. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L3805` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L4) · [Before (L4-L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4-L3805)

```diff
-   43441: (tt, pt, ht) => {
-     function Lt(tt) {
-       return !(!tt.lobbyLeaderboardInfo && !tt.lobbyManage)
-     }
-     ht.d(pt, {
-       c: () => Lt
-     })
-   },
-   43366: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => At
-     });
-     var Lt = ht(26),
-       Rt = ht(2419);
- 
-     function At(tt) {
- ... (3786 more removed lines; see GitHub link above)
+   40486: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L3807-L3808` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L6-L12) · [Before (L3807-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L3807-L3808)

```diff
-       e: () => At,
-       f: () => bt
+       c: () => Ur,
+       d: () => Dr,
+       h: () => Er,
+       j: () => Kr,
+       k: () => Sr,
+       n: () => pr,
+       r: () => zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L3810-L3811` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L14-L22) · [Before (L3810-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L3810-L3811)

```diff
-     var Lt = ht(42634);
-     let Rt = !1;
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+       gr = or(68),
+       Xr = or(79),
+       nr = or(1425);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L3814` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L25-L28) · [Before (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L3814)

```diff
-       return Rt
+       var rr;
+       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
+         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L3818-L3921` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L32-L38) · [Before (L3818-L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L3818-L3921)

```diff
-       Rt = tt, tt ? Lt.h.setMultiplierType("emoteWheel", 0) : Lt.h.removeMultiplier("emoteWheel")
-     }
-   },
-   43433: (tt, pt, ht) => {
-     function Lt(tt) {
-       return Boolean(tt.uB.useInventory && tt.uB.useFullInventory && tt.fC.JRt(tt.LJ))
-     }
-     ht.d(pt, {
-       d: () => Lt
-     })
-   },
-   43330: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => At,
-       h: () => Rt
-     });
- ... (88 more removed lines; see GitHub link above)
+       var Wr;
+       let {
+         show: or
+       } = rr;
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
+       return (0, gr.useEffect)((() => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L3923-L4003` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L40-L45) · [Before (L3923-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L3923-L4003)

```diff
-         null === (tt = kt.running) || void 0 === tt || tt.stop()
-       }
-       stop() {
-         clearTimeout(this.timer), this.timer = null, kt.running === this && (kt.running = null)
-       }
-       schedule() {
-         const tt = Date.now(),
-           pt = this.tries.spacedBy(bt(), tt).nextDueMs() - tt;
-         this.timer = setTimeout(this.check, Math.min(pt, 100))
-       }
-     }
-     kt.running = null
-   },
-   43336: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => rt,
- ... (65 more removed lines; see GitHub link above)
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
+         showing: or,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Rr || void 0 === Rr ? void 0 : Rr.content
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4007-L4089` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L50-L51) · [Before (L4007-L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4007-L4089)

```diff
-       return tt === (0, Gt.d)().fS || (0, Gt.b)().client.hasEntity(tt)
-     }(0, At.onGameReset)(mt)
-   },
-   42294: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Ct,
-       d: () => Yt,
-       e: () => Dt,
-       h: () => Mt,
-       i: () => jt
-     });
-     var Lt = ht(41223),
-       Rt = ht(42300),
-       At = ht(441),
-       bt = ht.n(At),
-       Ut = ht(5787);
- ... (67 more removed lines; see GitHub link above)
+       let Wr = Br.get(rr);
+       return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4093-L4177` → after: `L55-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L55-L63) · [Before (L4093-L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4093-L4177)

```diff
-       var pt, ht;
-       return 1 / (null !== (pt = null === (ht = tt.Wm.Tbt()) || void 0 === ht ? void 0 : ht.projectionMatrix[0]) && void 0 !== pt ? pt : tt.Wm.bJ().activeCamera.getProjectionMatrix().m[0])
-     }
- 
-     function jt(tt, pt, ht) {
-       const Lt = tt.Wm.Tbt(),
-         Rt = Lt ? Lt.worldMatrix : tt.Wm.bJ().activeCamera.getWorldMatrix().m,
-         At = tt.tO;
-       for (let bt = 0; bt < 3; bt++) pt[bt] = Rt[12 + bt] + At[bt], ht[bt] = Rt[8 + bt];
-       bt().normalize(ht, ht)
-     }
- 
-     function lt(tt, pt) {
-       const ht = tt.tO,
-         Lt = tt.Wm.Tbt(),
-         Rt = Lt ? It.MLt(Lt.eye[0], Lt.eye[1], Lt.eye[2]) : tt.Wm.camera.globalPosition;
- ... (69 more removed lines; see GitHub link above)
+       let {
+         placement: Wr = "bottom"
+       } = rr;
+       const or = (0, gr.useRef)(null);
+       return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
+         ref: or,
+         id: `clientGameHud-${Wr}`,
+         style: {
+           display: "contents"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4179-L4229` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L65) · [Before (L4179-L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4179-L4229)

```diff
-       }
-   },
-   40116: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Gt
-     });
-     var Lt = ht(11613),
-       Rt = ht(8860),
-       At = ht(40122);
-     const bt = {
-         seat: "seat_timeout",
-         socket_unopened: "socket_timeout_unopened",
-         socket: "socket_timeout"
-       },
-       Ut = {
-         seat: "seat_lost",
- ... (35 more removed lines; see GitHub link above)
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4233` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L69) · [Before (L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4233)

```diff
-       return "object" === typeof tt && null !== tt ? tt.code : void 0
+       return (0, Rr.h)(Nr(rr))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4238` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L73-L78) · [Before (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4238)

```diff
-       return "refused" === (null === tt || void 0 === tt ? void 0 : tt.at) && Ut.has(tt.code)
+       let {
+         children: Wr,
+         placement: or = "bottom"
+       } = rr;
+       const mr = zr(or);
+       return mr ? (0, Xr.createPortal)(Wr, mr) : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4240` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L80) · [Before (L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4240)

```diff
-     let et = 0;
+     const pr = new Rr.d;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4243-L4258` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L83-L92) · [Before (L4243-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4243-L4258)

```diff
-       return et++, 1 === et ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
-     }
- 
-     function mt(tt) {
-       var pt;
-       return null !== (pt = Object.keys(Rt.c).find((pt => Rt.c[pt] === tt))) && void 0 !== pt ? pt : null
-     }
- 
-     function Tt(tt) {
-       return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Ot = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       const rr = (0, Rr.h)(pr);
+       return (0, nr.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === rr ? void 0 : {
+           "--top-hud-floor": `${rr}px`
+         },
+         children: (0, nr.jsx)(Ur, {
+           placement: "topCentre"
+         })
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4261` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L95) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4261)

```diff
-   43356: (tt, pt, ht) => {
+   37380: (rr, Wr, or) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4265-L4271` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L99-L100) · [Before (L4265-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4265-L4271)

```diff
-     var Lt = ht(417),
-       Rt = ht(118),
-       At = ht(22),
-       bt = ht(1605),
-       Ut = ht(1613),
-       Gt = ht(1847),
-       et = ht(40510);
+     var mr = or(6273),
+       xr = or(6278);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4275-L4276` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L104-L109) · [Before (L4275-L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4275-L4276)

```diff
-         ct: pt,
-         zt: ht
+         children: Wr,
+         showing: or,
+         globallyUniqueKey: Vr,
+         alwaysMountChildren: Zr = !1,
+         doGameplayStartStopOnShow: dr = !0,
+         keepsMovement: Rr = !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4278-L4281` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L111) · [Before (L4278-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4278-L4281)

```diff
-       const kt = null !== pt && void 0 !== pt ? pt : (0, Ut.d)().gameNameWithVariation;
-       (0, Lt.G)(kt) && ((0, et.m)(), (0, bt.U)((() => {
-         console.log("Received matchmaking order from game server to game", pt), (0, At.k)("inGameReplay"), (0, Gt.navigatePreserveSearch)((0, Rt.e)(kt, null !== ht && void 0 !== ht ? ht : void 0))
-       }), "video_start"))
+       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4284` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L114) · [Before (L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4284)

```diff
-   43353: (tt, pt, ht) => {
+   11231: (rr, Wr, or) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4286-L4288` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L116) · [Before (L4286-L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4286-L4288)

```diff
-       b: () => kt,
-       d: () => Gt,
-       e: () => et,
+       c: () => Vr,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4291-L4333` → after: `L119-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L119-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L119-L132) · [Before (L4291-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4291-L4333)

```diff
-     var Lt = ht(2391),
-       Rt = ht(26),
-       At = ht(1631),
-       bt = ht(1472);
-     const Ut = new Map;
- 
-     function Gt(tt, pt) {
-       Rt.m.bm("newUiRequest", {
-         id: tt,
-         clientParameters: pt
-       }, !0)
-     }
- 
-     function et(tt) {
-       Rt.m.bm("removeUiRequest", tt, !0);
-       const pt = Ut.get(tt);
- ... (27 more removed lines; see GitHub link above)
+     let mr = null;
+     const xr = function(rr) {
+         const Wr = {
+           cycle: rr,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return mr = Wr, () => {
+           mr === Wr && (mr = null)
+         }
+       },
+       Vr = () => {
+         var rr;
+         return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4335-L4340` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L134-L136) · [Before (L4335-L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4335-L4340)

```diff
-   40122: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => bt,
-       e: () => et,
-       i: () => Ut,
-       m: () => At
+   66473: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       Smp2OnboardingUi: () => Nr
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4342-L4343` → after: `L138-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L138-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L138-L149) · [Before (L4342-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4342-L4343)

```diff
-     var Lt = ht(864),
-       Rt = ht(3120);
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(64103),
+       dr = or(25),
+       Rr = or(40486),
+       gr = or(3732),
+       Xr = or(2439),
+       nr = or(4869),
+       Sr = or(20),
+       Er = or(64100),
+       Br = or(1425);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4346-L4356` → after: `L152-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L152-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L152-L208) · [Before (L4346-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4346-L4356)

```diff
-       const pt = tt.endsWith(Lt.j);
-       return {
-         text: (pt ? tt.slice(0, -Lt.j.length) : tt) || null,
-         dropsCache: pt
-       }
-     }
-     const bt = "Either your internet isn't working or this is a bug.";
- 
-     function Ut(tt, pt) {
-       const ht = et(tt);
-       return null !== ht.name && "" === Lt.c[ht.name].text && null !== pt ? pt : ht.reason
+       let {
+         store: Wr
+       } = rr;
+       const or = function(rr) {
+           const [Wr, or] = (0, mr.useState)((() => rr.get()));
+           return (0, mr.useEffect)((() => {
+             const Wr = dr.l.subscribe(Er.d, (rr => {
+               or(rr)
+             }));
+             return or(rr.get()), () => {
+               dr.l.unsubscribe(Wr)
+             }
+           }), [rr]), Wr
+         }(Wr),
+         xr = (0, nr.d)(),
+         {
+ ... (41 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4361-L4383` → after: `L212-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L212-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L212-L247) · [Before (L4361-L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4361-L4383)

```diff
-       var pt;
-       let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const At = null !== (pt = Object.keys(Lt.c).find((pt => Lt.c[pt].code === tt))) && void 0 !== pt ? pt : null;
-       if (null === At) return {
-         code: tt,
-         name: At,
-         reason: null !== ht && void 0 !== ht ? ht : `${bt}\nCode: ${tt}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
-       const {
-         text: Ut,
-         canReconnect: et = !1
-       } = Lt.c[At], kt = tt === Lt.c.outdatedVersion.code || tt === Lt.c.loadRecaptchaError.code;
-       return {
- ... (7 more removed lines; see GitHub link above)
+       let {
+         path: Wr
+       } = rr;
+       const or = Wr.steps[Wr.step],
+         mr = (0, Zr.h)(or);
+       return (0, Br.jsxs)("div", {
+         className: "Smp2PathCard",
+         children: [(0, Br.jsx)("span", {
+           className: "Smp2PathTitle",
+           children: Wr.title
+         }), (0, Br.jsx)("div", {
+           className: "Smp2PathSegments",
+           "aria-hidden": "true",
+           children: Wr.steps.map(((rr, or) => (0, Br.jsx)("span", {
+             className: Vr()("Smp2PathSegment", {
+               Filled: or < Wr.step,
+ ... (20 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4386` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L250) · [Before (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4386)

```diff
-   43344: (tt, pt, ht) => {
+   40055: (rr, Wr, or) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4388` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L252-L253) · [Before (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4388)

```diff
-       e: () => Lt
+       d: () => xr,
+       h: () => Vr
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4392` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L258) · [Before (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4392)

```diff
-         this.members = new Map
+         this.value = null, this.listeners = new Set
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4394-L4421` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L260-L263) · [Before (L4394-L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4394-L4421)

```diff
-       apply(tt) {
-         const pt = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const Lt of tt.NA) {
-           let tt = this.members.get(Lt.wA);
-           if (tt || (tt = {
-               name: null,
-               settings: {}
-             }, this.members.set(Lt.wA, tt), pt.added.push(Lt.wA)), null !== Lt.xA && (tt.name = Lt.xA), null !== Lt.HA || Lt.VA.length > 0) {
-             const ht = null === Lt.HA ? {} : JSON.parse(Lt.HA);
-             Object.assign(tt.settings, ht);
-             for (const pt of Lt.VA) delete tt.settings[pt], ht[pt] = void 0;
-             pt.settingChanges.push({
- ... (12 more removed lines; see GitHub link above)
+       set(rr) {
+         if (rr !== this.value) {
+           this.value = rr;
+           for (const rr of this.listeners) rr()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4425-L4437` → after: `L266-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L266-L269) · [Before (L4425-L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4425-L4437)

```diff
-       has(tt) {
-         return this.members.has(tt)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(tt) {
-         var pt, ht;
-         return null !== (pt = null === (ht = this.members.get(tt)) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : void 0
-       }
-       getSettings(tt) {
-         var pt;
-         return null === (pt = this.members.get(tt)) || void 0 === pt ? void 0 : pt.settings
+       claim(rr) {
+         return this.set(rr), () => {
+           this.value === rr && this.set(null)
+         }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4439-L4441` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L271-L272) · [Before (L4439-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4439-L4441)

```diff
-       getSetting(tt, pt) {
-         var ht;
-         return null === (ht = this.members.get(tt)) || void 0 === ht ? void 0 : ht.settings[pt]
+       get() {
+         return this.value
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4443-L4444` → after: `L274-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L274-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L274-L277) · [Before (L4443-L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4443-L4444)

```diff
-       clear() {
-         this.members.clear()
+       subscribe(rr) {
+         return this.listeners.add(rr), () => {
+           this.listeners.delete(rr)
+         }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4456-L4460` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/195.js#L282-L285) · [Before (L4456-L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/195.js#L4456-L4460)

```diff
-       const pt = tt.type;
-       return {
-         type: pt,
-         params: tt[pt]
-       }
+       const [Wr, or] = (0, mr.useState)((() => rr.get()));
+       return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
+         or(rr.get())
+       })))), [rr]), Wr
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/196.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/196.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/196.js#L4)

```diff
-   37552: (tt, pt, ht) => {
+   11290: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/196.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/196.js#L6-L9)

```diff
-       e: () => ut,
-       f: () => Pt,
-       i: () => Ft,
-       m: () => gt
+       c: () => Zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L11-L107` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/196.js#L8-L10) · [Before (L11-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/196.js#L11-L107)

```diff
-     var Lt = ht(64),
-       Rt = ht(424),
-       At = ht(3941),
-       bt = ht(1762),
-       Ut = ht(1679),
-       Gt = ht(1418),
-       et = ht(22),
-       kt = ht(37559),
-       mt = ht(37567),
-       Tt = ht(37607);
-     const Ot = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function rt(tt, pt) {
-       const ht = 0 === tt.kills ? null : pt(1 === tt.kills && tt.finalKill ? "postMatch:potgFinalKill" : Ot[Math.min(tt.kills, Ot.length - 1)]);
-       if (0 === tt.beds) return null !== ht && void 0 !== ht ? ht : "";
-       if (null === ht) return 1 === tt.beds ? pt("postMatch:potgBedBreak") : pt("postMatch:potgBedBreaks", {
- ... (81 more removed lines; see GitHub link above)
+     var mr = or(11297),
+       xr = or(699),
+       Vr = or(773);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L110-L111` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/196.js#L13-L22) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/196.js#L110-L111)

```diff
-       lt = tt;
-       for (const pt of Xt) pt()
+       var Wr, or;
+       if ((0, xr.E)(rr)) return !0;
+       const Zr = null !== (Wr = null === (or = Vr.siteUsedData[Vr.siteUsed]) || void 0 === or ? void 0 : or.adConfig.showRewardedAds) && void 0 !== Wr && Wr;
+       for (const xr in rr) {
+         const Wr = rr[xr];
+         if (null !== Wr && void 0 !== Wr && Wr.items)
+           for (const rr in Wr.items)
+             if ((0, mr.e)(Wr.items[rr], Zr)) return !1
+       }
+       return !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L113-L179` → after: `L24-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L24-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/196.js#L24-L36) · [Before (L113-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/196.js#L113-L179)

```diff
- 
-     function dt() {
-       const tt = gt(),
-         pt = function() {
-           const [tt, pt] = (0, Lt.useState)(lt);
-           return (0, Lt.useEffect)((() => {
-             const tt = () => {
-               pt(lt)
-             };
-             return Xt.add(tt), tt(), () => {
-               Xt.delete(tt)
-             }
-           }), []), tt
-         }(),
-         ht = (0, ft.h)(),
-         Rt = (0, kt.b)(),
- ... (51 more removed lines; see GitHub link above)
+   },
+   63730: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       getClientGameLeaderboardKey: () => mr.r,
+       getClientGameMapKey: () => mr.s,
+       shopIsEmpty: () => xr.c
+     });
+     var mr = or(3976),
+       xr = or(11290)
+   },
+   11297: (rr, Wr, or) => {
+     function mr(rr, Wr) {
+       return !rr.hidden && (Wr || !rr.isRewardedAd)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L183-L292` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/196.js#L40) · [Before (L183-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/196.js#L183-L292)

```diff
-       let {
-         offer: pt,
-         close: ht,
-         escHint: Lt = !1
-       } = tt;
-       const {
-         t: Rt
-       } = (0, Gt.A)(), At = (0, Kt.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
-         isTouchScreen: kt
-       } = (0, et.l)(["isTouchScreen"]);
-       return (0, jt.jsxs)("div", {
-         className: "MatchReplayCard",
-         children: [null !== pt.play && (0, jt.jsxs)("div", {
-           className: "MatchReplayCardText",
-           children: [(0, jt.jsx)("div", {
-             className: "MatchReplayCardTitle SmallTextBold",
- ... (94 more removed lines; see GitHub link above)
+       return "object" === typeof rr ? rr.option : rr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L296-L302` → after: `L44-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L44-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/196.js#L44-L50) · [Before (L296-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/196.js#L296-L302)

```diff
-       mt = tt, Tt = pt, At.b.set({
-         isUiHiddenByPostMatch: tt > 0
-       });
-       const ht = tt + pt > 0;
-       ht !== bt && (bt = ht, Ut.forEach((tt => {
-         tt(ht)
-       })))
+       var or;
+       if ("dropdown" === (null === (or = rr.userInput) || void 0 === or ? void 0 : or.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
+         for (const or of rr.userInput.dropdownOptions)
+           if (xr(or) === Wr) return "object" === typeof or ? or.cost : rr.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", rr, "input:", Wr)
+       }
+       return rr.cost
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L327-L331` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/196.js#L55-L56) · [Before (L327-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/196.js#L327-L331)

```diff
-       console.error(pt), Lt.NotificationProvider.showAlertPopup({
-         title: tt,
-         subtitle: null !== (At = (0, Rt.e)(pt)) && void 0 !== At ? At : ht,
-         confirmText: "OK"
-       })
+       const xr = null !== (mr = or.excludedPlayers) && void 0 !== mr ? mr : [Wr];
+       return rr.filter((rr => !xr.includes(rr)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L342-L949` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/196.js#L62-L63) · [Before (L342-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/196.js#L342-L949)

```diff
-       g: () => Ot
-     });
-     var Lt = ht(64),
-       Rt = ht(2391),
-       At = ht(37581),
-       bt = ht(432);
-     const Ut = "Someone";
-     class Gt {
-       constructor(tt, pt) {
-         this.found = tt, this.scope = pt, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = tt.me, this.myTeam = null === tt.me ? void 0 : tt.teams.get(tt.me), this.subject = tt.ownRecording || "me" === pt ? tt.me : null
-       }
-       shows(tt) {
-         const {
-           me: pt,
-           myTeam: ht
-         } = this, Lt = "me" === this.scope;
- ... (592 more removed lines; see GitHub link above)
+       e: () => mr
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/197.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/197.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L2)

```diff
- export const ids = [197, 259];
+ export const ids = [197];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L14090` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L18) · [Before (L4-L14090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L14090)

```diff
-   37263: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       EverythingMenu: () => jO
-     });
-     var Lt = ht(64),
-       Rt = ht(77),
-       At = ht(1330),
-       bt = ht.n(At),
-       Ut = ht(1679),
-       Gt = ht(1418),
-       et = ht(2566),
-       kt = ht(1762),
-       mt = ht(1339),
-       Tt = ht(1504);
- 
-     function Ot(tt) {
- ... (14071 more removed lines; see GitHub link above)
+   43462: (rr, Wr, or) => {
+     var mr = {
+       "./cape_cow_cream.png": 30550,
+       "./cape_cow_normal.png": 30557,
+       "./cape_creator_level1.png": 30560,
+       "./cape_creator_level2.png": 30564,
+       "./cape_creator_level3.png": 30569,
+       "./cape_gift.png": 30576,
+       "./cape_none.png": 30580,
+       "./cape_pig.png": 30585,
+       "./cape_sheep.png": 30587,
+       "./cape_super.png": 30594,
+       "./cape_super_inverted.png": 30596,
+       "./cape_youtuber.png": 30604
+     };
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14093-L14097` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L21-L22) · [Before (L14093-L14097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14093-L14097)

```diff
-       for (const pt of tt.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${et}})`, "gi"))) {
-         const tt = it(rt(pt[1], Gt));
-         if (tt) return tt
-       }
-       return null
+       var Wr = Vr(rr);
+       return or(Wr)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14101-L14228` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L26-L28) · [Before (L14101-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14101-L14228)

```diff
-       if (!tt || tt.length !== Gt || mt(tt.slice(0, -1)) !== tt[tt.length - 1]) return null;
-       const pt = tt[0],
-         ht = {
-           ...Lt.f,
-           style: 1 & pt ? "shapes" : "classic"
-         };
-       At.forEach(((tt, Lt) => {
-         ht[tt] = 0 !== (pt & 1 << Lt + 1)
-       }));
-       let Rt = 1;
-       for (const Lt of Ut) ht[Lt] = tt[Rt] << 16 | tt[Rt + 1] << 8 | tt[Rt + 2], Rt += 3;
-       for (const At of bt) {
-         const {
-           min: pt,
-           step: bt
-         } = Lt.e[At];
- ... (112 more removed lines; see GitHub link above)
+       if (!or.o(mr, rr)) {
+         var Wr = new Error("Cannot find module '" + rr + "'");
+         throw Wr.code = "MODULE_NOT_FOUND", Wr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14231-L14248` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L32-L34) · [Before (L14231-L14248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14231-L14248)

```diff
- 
-     function Ut(tt, pt) {
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       return Object.keys(Rt).every((Lt => ht.includes(Lt) || tt[Lt] === pt[Lt]))
-     }
- 
-     function Gt(tt) {
-       return Ut(tt, Rt)
-     }
- 
-     function et(tt) {
-       return `#${tt.toString(16).padStart(6,"0")}`
-     }
- 
-     function kt(tt) {
-       const pt = /^#?([0-9a-f]{6})$/i.exec(tt.trim());
- ... (2 more removed lines; see GitHub link above)
+     xr.keys = function() {
+       return Object.keys(mr)
+     }, xr.resolve = Vr, rr.exports = xr, xr.id = 43462
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14250-L14273` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L36) · [Before (L14250-L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14250-L14273)

```diff
-   37403: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => kt,
-       e: () => mt,
-       h: () => Tt,
-       i: () => Ot
-     });
-     var Lt = ht(64),
-       Rt = ht(39),
-       At = ht(37401),
-       bt = ht(37383);
-     const Ut = "crosshairCode";
-     let Gt = null;
-     const et = new Set;
- 
-     function kt() {
- ... (8 more removed lines; see GitHub link above)
+   43450: (rr, Wr, or) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14275-L14276` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L38) · [Before (L14275-L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14275-L14276)

```diff
-       Gt = tt, (0, bt.o)(tt) ? Rt.g.removeItem(Ut) : Rt.g.setItem(Ut, (0, At.j)(tt));
-       for (const pt of et) pt()
+       return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14280-L14334` → after: `L42-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L42-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L42-L60) · [Before (L14280-L14334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14280-L14334)

```diff
-       return et.add(tt), () => {
-         et.delete(tt)
-       }
-     }
- 
-     function Ot() {
-       const [tt, pt] = (0, Lt.useState)(kt);
-       return (0, Lt.useEffect)((() => {
-         const tt = () => {
-           pt(kt())
-         };
-         return tt(), Tt(tt)
-       }), []), tt
-     }
-   },
-   37483: (tt, pt, ht) => {
- ... (39 more removed lines; see GitHub link above)
+       const Wr = rr.particles;
+       return {
+         opts: {
+           texture: Wr.texture,
+           capacity: Wr.capacity,
+           minLifeTime: Wr.minLifeTime,
+           maxLifeTime: Wr.maxLifeTime,
+           minSize: Wr.minSize,
+           maxSize: Wr.maxSize,
+           minEmitPower: Wr.minEmitPower,
+           maxEmitPower: Wr.maxEmitPower,
+           emitRate: Wr.emitRate,
+           gravity: mr(Wr.gravity),
+           dir1: mr(Wr.dir1),
+           dir2: mr(Wr.dir2),
+           colorGradients: Wr.colorGradients,
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14385-L14405` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L64-L65) · [Before (L14385-L14405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14385-L14405)

```diff
-       c: () => bt,
-       d: () => At
-     });
-     var Lt = ht(11620);
-     let Rt = {
-       open: async () => {
-         throw new Error(Lt.b.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
-     };
- 
-     function At(tt) {
-       Rt = tt
- ... (5 more removed lines; see GitHub link above)
+       c: () => xr
+     })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14407` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L67) · [Before (L14407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14407)

```diff
-   11620: (tt, pt, ht) => {
+   43442: (rr, Wr, or) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14414-L14416` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L72) · [Before (L14414-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14414-L14416)

```diff
-     var Lt = ht(26);
-     const Rt = 1500,
-       At = 1e3,
+     const mr = 130,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14418-L14523` → after: `L74-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L74-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L74-L224) · [Before (L14418-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14418-L14523)

```diff
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
-         clipSaved: {
-           text: "Clip saved",
-           type: "Success"
-         },
- ... (90 more removed lines; see GitHub link above)
+         hat: {
+           hat_0_0: 141,
+           hat_0_1: 141,
+           hat_0_2: 141,
+           hat_0_3: 141,
+           hat_0_4: 141,
+           hat_0_5: 141,
+           hat_0_6: 141,
+           hat_13_0: 148,
+           hat_13_1: 148,
+           hat_13_2: 148,
+           hat_13_3: 148,
+           hat_13_4: 148,
+           hat_13_5: 148,
+           hat_13_6: 148,
+           hat_14_0: 170,
+ ... (135 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14525-L14559` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L226) · [Before (L14525-L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14525-L14559)

```diff
-       },
-       Ut = new Set(Object.values(bt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));
- 
-     function Gt(tt) {
-       return tt instanceof Error && Ut.has(tt.message) ? tt.message : void 0
-     }
- 
-     function et(tt) {
-       Lt.m.bm("hideBottomMessage", tt.text)
-     }
- 
-     function kt(tt) {
-       var pt;
-       const ht = null !== (pt = tt.timeoutMs) && void 0 !== pt ? pt : "Error" === tt.type ? Rt : At;
-       Lt.m.bm("showBottomMessage", {
-         message: tt.text,
- ... (19 more removed lines; see GitHub link above)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14561` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L228) · [Before (L14561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14561)

```diff
-   37485: (tt, pt, ht) => {
+   43437: (rr, Wr, or) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14570-L14575` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L233) · [Before (L14570-L14575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14570-L14575)

```diff
-       o: () => rt,
-       q: () => ft,
-       t: () => qt,
-       u: () => Tt,
-       v: () => Gt,
-       y: () => kt
+       l: () => Sr
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14577-L14642` → after: `L235-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L235-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L235-L359) · [Before (L14577-L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14577-L14642)

```diff
-     var Lt = ht(432);
-     const Rt = "bedwarsHud:",
-       At = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function bt(tt) {
-       if ("" !== tt) return {
-         "--team": (0, Lt.Z)(tt),
-         "--teamText": (0, Lt._)(tt)
-       }
-     }
- 
-     function Ut(tt) {
-       return `${(0,Lt.X)(tt)} Bed`
-     }
- 
-     function Gt(tt) {
- ... (50 more removed lines; see GitHub link above)
+     var mr = or(128),
+       xr = or(2950),
+       Vr = or(43442);
+     const Zr = {
+         hat: {
+           hat_0_0: 132,
+           hat_0_1: 132,
+           hat_0_2: 132,
+           hat_0_3: 132,
+           hat_0_4: 132,
+           hat_0_5: 132,
+           hat_0_6: 132,
+           hat_13_0: 147,
+           hat_13_1: 147,
+           hat_13_2: 147,
+           hat_13_3: 147,
+ ... (109 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14644-L14689` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L361-L363) · [Before (L14644-L14689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14644-L14689)

```diff
-         return ht
-       })).join(",")
-     }
- 
-     function Kt(tt) {
-       return tt.split(",").map(Number)
-     }
- 
-     function it(tt, pt) {
-       const ht = null === pt ? void 0 : Kt(pt);
-       return Object.fromEntries(At.map(((pt, Lt) => {
-         var Rt;
-         const At = tt[pt],
-           bt = null !== (Rt = null === At || void 0 === At ? void 0 : At.amount) && void 0 !== Rt ? Rt : 0,
-           Ut = null === At || void 0 === At ? void 0 : At.inventoryAmount;
-         return [pt, ht && void 0 !== Ut ? Math.max(0, bt + ht[Lt] - Ut) : bt]
- ... (30 more removed lines; see GitHub link above)
+       },
+       dr = ["hat", "head"];
+     class Rr {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14691-L14693` → after: `L365-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L365-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L365-L408) · [Before (L14691-L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14691-L14693)

```diff
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         this.random = rr, this.pose = {
+           pos: [0, 0, 0],
+           yaw: 0,
+           mode: "flying",
+           seated: !1,
+           moving: !1,
+           clip: void 0
+         }, this.nU = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+       }
+       step(rr) {
+         var Wr;
+         const {
+           feet: or,
+           heading: mr,
+           tuning: xr
+ ... (28 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14695-L14696` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L410-L411) · [Before (L14695-L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14695-L14696)

```diff
-       isHeld() {
-         return this.holding && Rt() !== this.heldOrientation && (this.holding = !1), this.holding
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14698-L14701` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L413-L414) · [Before (L14698-L14701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14698-L14701)

```diff
-       hold() {
-         this.heldOrientation = Rt(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, Lt.Nf)(new Error("Game view size held for 60 s"))
-         }), 6e4)
+       tricking(rr) {
+         return void 0 !== rr.trick && this.trickS < rr.trick.lengthS
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14703-L14710` → after: `L416-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L416-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L416-L422) · [Before (L14703-L14710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14703-L14710)

```diff
-       release() {
-         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
-           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
-           else {
-             this.holding = !1;
-             for (const tt of this.resizers) tt()
-           }
-         }), 1e3)
+       stepTrick(rr, Wr, or) {
+         var mr;
+         this.trickS += or;
+         const {
+           trick: xr
+         } = rr;
+         xr && void 0 !== (null === (mr = rr.clips) || void 0 === mr ? void 0 : mr.trick) && Wr && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(xr)), this.untilTrickS -= or, this.untilTrickS <= 0 && !this.tricking(rr) && (this.trickS = 0, this.untilTrickS = … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14712-L14718` → after: `L424-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L424-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L424-L429) · [Before (L14712-L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14712-L14718)

```diff
-       heldSizer(tt) {
-         let pt = !1;
-         return () => {
-           if (pt && this.isHeld()) return null;
-           const ht = tt();
-           return pt ||= null !== ht, ht
-         }
+       trickGap(rr) {
+         let {
+           minGapS: Wr,
+           maxGapS: or
+         } = rr;
+         return Wr + (or - Wr) * this.random()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14720-L14723` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L431-L432) · [Before (L14720-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14720-L14723)

```diff
-       onRelease(tt) {
-         return this.resizers.add(tt), () => {
-           this.resizers.delete(tt)
-         }
+       VZ(rr, Wr) {
+         return "perched" === rr ? this.perchLocked ? "perch" : "land" : this.tricking(Wr) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14763-L14764` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L436-L437) · [Before (L14763-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14763-L14764)

```diff
-     function Tt(tt) {
-       return "outcome" in tt && "failed" === tt.outcome
+     function gr(rr, Wr) {
+       return rr.bobAmplitude * Math.sin(2 * Math.PI * rr.bobHz * Wr)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14767-L14770` → after: `L440-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L440-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L440-L446) · [Before (L14767-L14770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14767-L14770)

```diff
-     function Ot(tt) {
-       return console.error("Error when trying to get with new name from DB", tt), {
-         outcome: "refused",
-         message: tt
+     function Xr(rr, Wr) {
+       let or = Vr.e;
+       for (const Vr of dr) {
+         const dr = rr[Vr];
+         if (void 0 === dr) continue;
+         const Rr = (0, mr.d)(Zr[Vr], dr);
+         void 0 !== Rr && Rr > or && !nr((0, mr.d)(xr.g[Vr], dr), Wr) && (or = Rr)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14772-L14789` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L448) · [Before (L14772-L14789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14772-L14789)

```diff
-     }
-     async function rt(tt) {
-       const pt = await mt(tt, "/index/name/random", {});
-       return Tt(pt) ? pt : "err" in pt ? Ot(pt.err) : (tt.setPlayerName(pt.name), {
-         outcome: "changed",
-         name: pt.name
-       })
-     }
-     async function ft(tt, pt) {
-       const ht = await mt(tt, "/index/name/update", {
-         name: pt
-       });
-       return Tt(ht) ? ht : "err" in ht ? Ot(ht.err) : ht.nameExists ? {
-         outcome: "taken"
-       } : (tt.setPlayerName(pt), {
-         outcome: "changed",
- ... (2 more removed lines; see GitHub link above)
+       return (or - Vr.e) / 64
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14793-L14796` → after: `L452-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L452-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L452-L457) · [Before (L14793-L14796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14793-L14796)

```diff
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const Lt = 1 === pt ? 1 : 10 ** (pt - 1),
-         At = String(Lt + Math.floor(ht() * (10 ** pt - Lt)));
-       return `${tt.slice(0,Rt.d-pt)}${At}`
+       var or;
+       const mr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.attachments) && void 0 !== or ? or : [];
+       return mr.length > 0 && mr.every((rr => {
+         var or, mr;
+         return null !== (or = null === (mr = rr.hideOnArmourPartsEquip) || void 0 === mr ? void 0 : mr.some(Wr)) && void 0 !== or && or
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14798-L14809` → after: `L459-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L459-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L459-L462) · [Before (L14798-L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14798-L14809)

```diff
-     const it = [1, 2, 3, 4];
-     async function qt(tt, pt) {
-       const ht = await ft(tt, pt);
-       if ("taken" !== ht.outcome) return ht;
-       for (const Lt of it) {
-         const ht = Kt(pt, Lt),
-           Rt = await ft(tt, ht);
-         if ("taken" !== Rt.outcome) return Rt
-       }
-       return {
-         outcome: "taken"
-       }
+ 
+     function Sr(rr, Wr, or, mr, xr) {
+       const [Vr, Zr, dr] = or;
+       rr[0] = Wr[0] + Vr * xr + dr * mr, rr[1] = Wr[1] + Zr, rr[2] = Wr[2] - Vr * mr + dr * xr
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14812` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L465) · [Before (L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14812)

```diff
-   37363: (tt, pt, ht) => {
+   42281: (rr, Wr, or) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14814` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L467) · [Before (L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14814)

```diff
-       c: () => Ut,
+       b: () => xr,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14817-L14820` → after: `L470-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L470-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L470-L472) · [Before (L14817-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14817-L14820)

```diff
-     var Lt = ht(22);
-     const Rt = 24,
-       At = "farNametags",
-       bt = 1e5;
+     var mr = or(7047);
+     const xr = "particle-",
+       Vr = new Set(mr.e);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14822-L14833` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L474-L475) · [Before (L14822-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14822-L14833)

```diff
-     function Ut() {
-       var tt;
-       return null === (tt = Lt.b.get("showDistantNametags")) || void 0 === tt || tt
-     }
- 
-     function Gt() {
-       var tt;
-       return null !== (tt = function() {
-         const tt = new URLSearchParams(window.location.search).get(At),
-           pt = null === tt || "" === tt ? NaN : Number(tt);
-         return Number.isFinite(pt) && pt >= 0 ? Math.min(pt, bt) : null
-       }()) && void 0 !== tt ? tt : Ut() ? 0 : Rt
+     function Zr(rr) {
+       return Vr.has(rr)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14836` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L478) · [Before (L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14836)

```diff
-   37369: (tt, pt, ht) => {
+   11360: (rr, Wr, or) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14838-L14840` → after: `L480-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L480-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L480-L498) · [Before (L14838-L14840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14838-L14840)

```diff
-       c: () => et,
-       f: () => Tt,
-       j: () => kt
+       e: () => Zr,
+       g: () => Rr,
+       i: () => dr
+     });
+     or(25);
+     var mr = or(2319),
+       xr = or(1686),
+       Vr = or(1667);
+     const Zr = rr => {
+         var Wr, or;
+         return (0, Vr.k)() && null !== (Wr = null === (or = (0, xr.f)()) || void 0 === or ? void 0 : or.getGlyphForNoaAction(rr)) && void 0 !== Wr ? Wr : null
+       },
+       dr = "controllerGlyph:",
+       Rr = rr => rr.startsWith(dr);
+     Vr.d, mr.e, mr.d
+   },
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14842-L14846` → after: `L500-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L500-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L500-L521) · [Before (L14842-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14842-L14846)

```diff
-     var Lt = ht(900),
-       Rt = ht(97),
-       At = ht(768),
-       bt = ht(1015);
-     const Ut = new Set(["mali_bifrost"]);
+     var mr = or(42513),
+       xr = or(3030),
+       Vr = or(682),
+       Zr = or(40200),
+       dr = or(2957),
+       Rr = or(40212),
+       gr = or(41195),
+       Xr = or(41502),
+       nr = or(42477),
+       Sr = or(41790),
+       Er = or(41660),
+       Br = or(41782),
+       Nr = or(41667),
+       Ur = or(43386),
+       zr = or(42486),
+       Dr = or(43357),
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14849` → after: `L524-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L524-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L524-L555) · [Before (L14849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14849)

```diff
-       return !1
+       return Promise.all([or.e(300), or.e(362), or.e(0)]).then((() => or(63793)))
+     }
+     var lr = or(42612),
+       Qr = or(43437),
+       Fr = or(43450),
+       ar = or(42919);
+     var Cr = or(5505),
+       Ar = or(42804);
+     const fr = [0, 1, 0];
+     class wr {
+       constructor(rr) {
+         this.node = rr, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
+         for (const Wr of rr.getChildTransformNodes()) this.nodesByName.set(Wr.name, Wr), this.rests.set(Wr.name, (0, Ar.e)(Wr))
+       }
+       play(rr, Wr) {
+         const or = this.clip(rr);
+ ... (16 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14852-L14858` → after: `L558-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L558-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L558-L672) · [Before (L14852-L14858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14852-L14858)

```diff
-     function et() {
-       if (bt.g) return;
-       const tt = (0, Rt.pageOperatingSystem)();
-       if ("android" !== tt && "windows" !== tt) return;
-       if ("windows" === tt) {
-         if ((0, bt.e)("webgl_default")) return;
-         return tt => "qualcomm" === (0, Rt.normaliseGpuVendor)((0, At.b)(tt).vendor)
+     function Or(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return new Sr.l(rr[0] * Wr, rr[1] * Wr, rr[2] * Wr)
+     }
+     class kr {
+       constructor(rr, Wr) {
+         this.xx = rr, this.scale = Wr, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
+       }
+       async setPet(rr) {
+         var Wr;
+         this.petName = rr, null === (Wr = this.shownPet) || void 0 === Wr || Wr.node.YF(!1), this.shownPet = null;
+         const or = (0, lr.g)(rr);
+         if (!or) return;
+         let mr;
+         try {
+           mr = await this.petNode(or.model)
+ ... (99 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14864-L14865` → after: `L679-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L679-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L679-L691) · [Before (L14864-L14865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14864-L14865)

```diff
-     function kt(tt, pt) {
-       return "override" === tt ? () => !0 : "setting" === tt ? mt : pt()
+     function Gr(rr) {
+       const Wr = [],
+         or = [],
+         mr = [],
+         xr = [],
+         Vr = void 0 !== rr.width ? rr.width : void 0 !== rr.size ? rr.size : 1,
+         Zr = void 0 !== rr.height ? rr.height : void 0 !== rr.size ? rr.size : 1,
+         dr = 0 === rr.sideOrientation ? 0 : rr.sideOrientation || cr.c.DEFAULTSIDE,
+         Rr = Vr / 2,
+         gr = Zr / 2;
+       or.push(-Rr, -gr, 0), mr.push(0, 0, -1), xr.push(0, br.c ? 1 : 0), or.push(Rr, -gr, 0), mr.push(0, 0, -1), xr.push(1, br.c ? 1 : 0), or.push(Rr, gr, 0), mr.push(0, 0, -1), xr.push(1, br.c ? 0 : 1), or.push(-Rr, gr, 0), mr.push(0, 0, -1), xr.push(0, br.c ? 0 : 1), Wr.push(0) … [truncated]
+       const Xr = new cr.c;
+       return Xr.indices = Wr, Xr.positions = or, Xr.normals = mr, Xr.uvs = xr, Xr
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14869-L14873` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L695-L699) · [Before (L14869-L14873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14869-L14873)

```diff
-       const {
-         vendor: pt,
-         architecture: ht
-       } = (0, At.b)(tt);
-       return "powervr_rogue" !== (0, Lt.g)(pt, ht) || "powervr_b_d" === (0, Lt.o)()
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const mr = new hr.e(rr, or);
+       Wr.sideOrientation = hr.e._GetDefaultSideOrientation(Wr.sideOrientation), mr._originalBuilderSideOrientation = Wr.sideOrientation;
+       return Gr(Wr).applyToMesh(mr, Wr.updatable), Wr.sourcePlane && (mr.translate(Wr.sourcePlane.normal, -Wr.sourcePlane.d), mr.setDirection(Wr.sourcePlane.normal.scale(-1))), mr
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14875-L14886` → after: `L701-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L701-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L701-L767) · [Before (L14875-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14875-L14886)

```diff
-     async function Tt(tt) {
-       try {
-         const pt = kt(tt ? "setting" : "default", et),
-           ht = navigator.gpu;
-         if (void 0 === pt || pt === Gt || void 0 === ht) return !1;
-         const Lt = await (0, At.l)(ht, {
-           seed: !1,
-           compatibility: pt
-         });
-         return "string" !== typeof Lt && Lt.compatibility && !(0, At.e)(Lt.adapter)
-       } catch (pt) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", pt), !1
+     let er = !1;
+     er || (er = !0, cr.c.CreatePlane = Gr, hr.e.CreatePlane = (rr, Wr, or, mr, xr) => tr(rr, {
+       size: Wr,
+       width: Wr,
+       height: Wr,
+       sideOrientation: xr,
+       updatable: mr
+     }, or));
+     var Ir = or(43422),
+       vr = or(43411),
+       Mr = or(39610),
+       Jr = or(39619),
+       qr = or(39682);
+     or(1329), or(1383), or(2466), or(1657), or(440);
+     new WeakMap;
+     or(43061), or(43428);
+ ... (51 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L14889-L15084` → after: `L770-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L770-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L770-L793) · [Before (L14889-L15084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L14889-L15084)

```diff
-   },
-   37490: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Rt,
-       e: () => bt
-     });
-     const Lt = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
- ... (180 more removed lines; see GitHub link above)
+     var Tr = or(128),
+       Yr = or(43442);
+     const sr = 2.2 - .05;
+     class yr {
+       constructor(rr, Wr, or) {
+         this.camera = rr, this.scale = Wr, this.pitch = or, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
+       }
+       get rise() {
+         return this.nametagRise
+       }
+       wear(rr, Wr) {
+         this.worn.set(rr, Wr), this.raise()
+       }
+       setFits(rr) {
+         this.fits = rr, this.raise()
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15086-L15097` → after: `L795-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L795-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L795-L801) · [Before (L15086-L15097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15086-L15097)

```diff
-         pt = BigInt(Math.floor(tt))
-       } else pt = tt;
-       const Rt = pt < 0n ? -pt : pt,
-         At = pt < 0n ? "-" : "",
-         bt = Rt.toString();
-       if (bt.length <= ht) return `${At}${bt}`;
-       const Ut = 3 * Math.floor((bt.length - 1) / 3);
-       if (Ut < 3) return `${At}${bt}`;
-       if (Ut > 3 * Lt.length) {
-         const tt = bt[0],
-           pt = bt.slice(1, 3).replace(/0+$/, "");
-         return `${At}${pt?`${tt}.${pt}`:tt}e${bt.length-1}`
+         this.nametagRise = this.fits ? Math.max(0, rr / 64 + .1 - sr) : 0, this.raiseTo(this.nametagRise * this.scale)
+       }
+       raiseTo(rr) {
+         const {
+           fov: Wr
+         } = this.camera, or = this.pitch, mr = rr => Math.cos(or) + Math.sin(or) * Math.tan(or - Math.PI / 2 + rr), xr = (rr - this.applied) / (mr(Wr / 2) - mr(-Wr / 2));
+         this.camera.radius += xr, this.camera.target.y -= xr * mr(-Wr / 2), this.applied = rr
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15106-L15113` → after: `L804-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L804-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L804-L809) · [Before (L15106-L15113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15106-L15113)

```diff
-     const At = Lt.map((tt => {
-       let {
-         threshold: pt,
-         suffix: ht
-       } = tt;
-       return {
-         threshold: Number(pt),
-         suffix: ht
+     var ir = or(43334);
+     const Pr = (jr = 4, rW = ir.n, jr / (8 * rW));
+     var jr, rW;
+     class WW {
+       constructor(rr, Wr) {
+         this.animator = rr, this.attachments = Wr, this.walk = null, this.cycle = 0, this.shown = !1
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15115-L15120` → after: `L811-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L811-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L811-L841) · [Before (L15115-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15115-L15120)

```diff
-     })).filter((tt => {
-       let {
-         threshold: pt
-       } = tt;
-       return Number.isFinite(pt)
-     }));
+       set(rr) {
+         rr !== this.walk && (this.release(), this.walk = rr, this.cycle = 0)
+       }
+       write(rr) {
+         const {
+           walk: Wr,
+           animator: or
+         } = this;
+         null !== Wr && (or.isAnimationPlaying(Rr.g.Emote) ? this.release() : (this.cycle = (this.cycle + rr * Pr) % 1, Wr.bodyPose(or).apply(or, Wr.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Wr, this.cycle, 1), this.shown = !0))
+       }
+       release() {
+         null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
+       }
+     }
+     var oW = or(42941),
+       mW = or(43349),
+ ... (15 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15122-L15127` → after: `L843-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L843-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L843-L853) · [Before (L15122-L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15122-L15127)

```diff
-     function bt(tt) {
-       const pt = Math.abs(tt),
-         ht = tt < 0 ? "-" : "";
-       for (const {
-           threshold: Lt,
-           suffix: Rt
+     function aW(rr, Wr) {
+       if (!XW) return;
+       const Zr = (0, xr.f)();
+       if (Zr.gM(!1), mr.c.Player.meshApi.updatePlayerCosmetic(Zr.ZH, EW, rr, Wr, !0), DW.wear(rr, Wr), "cape" === rr)
+         if (Wr === Vr.f) nW.YF(!1);
+         else {
+           nW.YF(!0);
+           nW.material.diffuseTexture = new Ur.c(or(43462)(`./cape_${Wr}.png`), nW.U_(), {
+             invertY: !1,
+             samplingMode: Ur.c.NEAREST_NEAREST_MIPLINEAR
+           })
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15129-L15135` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L855) · [Before (L15129-L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15129-L15135)

```diff
-         of At)
-         if (pt >= Lt) {
-           const tt = pt / Lt;
-           if (tt >= 1e3) return `${ht}${pt.toExponential(2).replace("e+","e")}`;
-           let At;
-           return At = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${ht}${At}${Rt}`
-         } return `${ht}${pt}`
+       "walk" !== rr ? "pet" === rr ? FW.pet = UW.setPet(Wr) : "aura" === rr ? FW.aura = UW.setAura(Wr) : FW[rr] = NW.update(rr, Wr) : KW.set((0, oW.e)(Wr))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15224-L15228` → after: `L858-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L858-L860) · [Before (L15224-L15228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15224-L15228)

```diff
-     function bt(tt) {
-       var pt;
-       return null !== (pt = At[tt]) && void 0 !== pt ? pt : {
-         translationKey: ""
-       }
+     function CW(rr, Wr) {
+       const [or, mr] = (0, VW.h)(rr, Wr, window.devicePixelRatio);
+       dW.setSize(Math.max(or, Math.floor(rr)), Math.max(mr, Math.floor(Wr)))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15230-L15284` → after: `L862-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L862-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L862-L951) · [Before (L15230-L15284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15230-L15284)

```diff
-     const Ut = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
-         min: 5,
-         max: 6
-       }],
-       "Stone Enchanting Table": [{
-         min: 2,
-         max: 4
-       }, {
-         min: 5,
- ... (39 more removed lines; see GitHub link above)
+     let AW = 0;
+     class fW {
+       constructor(rr, Wr) {
+         var or;
+         this.framing = Wr, this.ready = pW, this.dev = {
+           canvas: () => lW,
+           captureFrame: rr => (0, ZW.b)((() => this.closed ? null : lW), (rr => {
+             const Wr = gW.onAfterRenderObservable.addOnce(rr);
+             return () => {
+               gW.onAfterRenderObservable.remove(Wr)
+             }
+           }), rr),
+           isolateHead(rr) {
+             const Wr = SW.getNodeNames(EW);
+             for (let or = 0; or < Wr.length; or++) "HeadMesh" !== Wr[or] && "__root__" !== Wr[or] && "TorsoNode" !== Wr[or] && SW.setNodeEnabled(EW, or, !1);
+             if (rr) {
+ ... (74 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15288-L15289` → after: `L955-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L955-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L955-L963) · [Before (L15288-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15288-L15289)

```diff
-       var pt;
-       return !0 === (null === tt || void 0 === tt || null === (pt = tt.customAttributes) || void 0 === pt ? void 0 : pt.cannotEnchant)
+       let {
+         yaw: Wr,
+         pitch: or,
+         radius: mr,
+         target: xr
+       } = rr;
+       DW.orbit((() => {
+         RW.alpha = Wr, RW.beta = or, mr && (RW.radius = mr), xr && RW.target.set(xr[0], xr[1], xr[2])
+       }))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15293-L15296` → after: `L967-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L967-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L967-L991) · [Before (L15293-L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15293-L15296)

```diff
-       const {
-         max: ht
-       } = Ut[tt].at(-1);
-       return pt <= ht
+       return rr.appendChild(lW), dW || function() {
+         dW = new gr.e(lW, !0, {
+           preserveDrawingBuffer: !0
+         });
+         const rr = (0, xr.f)();
+         dW.K4 = rr.Yn.engine.K4, gW = new Xr.e(dW), gW.clearColor = new Br.f(0, 0, 0, 0), gW.ambientColor = new Br.d(1, 1, 1), RW = new nr.b("XE", 0, 0, 1, Sr.l.Zero(), gW), RW.attachControl(lW, !0), RW.panningSensibility = 0, DW = new yr(RW, LW, xW.c.player.pitch), pW = (0, mr.l … [truncated]
+           XW = Wr.meshApi, nW = Wr.capeMesh, SW = rr.Yn.o4, EW = (0, mr.e)("Player", LW, !0, !0), SW.setPosition(EW, 0, -LW, 0);
+           const or = SW.getNamedNode(EW, "BodyMesh");
+           SW.attachTransformNode(nW, EW, or), SW.set(EW, "aOpacity", 1), SW.h_(EW, "aOpacity", 1), NW = new Dr.d(gW, SW, EW), UW = new kr(gW, LW), zW = new ur(gW, LW), BW = new zr.b, BW.oE = rr, BW.thinInstMgr = SW, BW.u6 = EW, BW.O4 = SW.RH(EW, 0), BW.modelLifeformType = "Player … [truncated]
+           const xr = nW.p_().boundingBox;
+           nW.position.y = ((24 - xr.maximum.y + xr.minimum.y) / 2 - 1 / 32) / LW, nW.position.z = -1 / LW, nW.rotationQuaternion = null;
+           const Vr = Math.PI / 18,
+             Zr = xr.maximum.y / LW;
+           nW.rotation.x = Vr;
+           const dr = Math.cos(Vr),
+             Rr = Math.sin(Vr);
+ ... (9 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15298-L15326` → after: `L993-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L993-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L993-L998) · [Before (L15298-L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15298-L15326)

```diff
- 
-     function mt(tt) {
-       const pt = Math.sin(tt / 80),
-         ht = tt => {
-           if (tt <= 0) return 0;
-           if (tt > 1) return 1;
-           let pt = 0;
-           const ht = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let Lt = 0; Lt < ht.length; Lt++) {
-             pt += (Lt % 2 === 0 ? 1 : -1) * ht[Lt] * Math.pow(tt, 2 + Lt) / (2 + Lt)
-           }
-           return 72 * pt
-         },
-         Lt = .3 - .78 * pt,
-         Rt = .5 - .78 * pt,
-         At = .6 - .7 * pt,
- ... (13 more removed lines; see GitHub link above)
+   },
+   39610: (rr, Wr, or) => {
+     function mr(rr, Wr, or) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Wr).getContext("2d", or);
+       const mr = document.createElement("canvas");
+       return mr.width = rr, mr.height = Wr, mr.getContext("2d", or)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15330-L15337` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L1002) · [Before (L15330-L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15330-L15337)

```diff
-       const {
-         min: ht,
-         max: Rt
-       } = Ut[tt][pt], At = Lt.d.sampleUniformIntDistribution(ht, Rt, "includeMax");
-       return {
-         ...mt(At),
-         level: At
-       }
+       return rr.getContext("2d", Wr)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15340` → after: `L1009-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1009-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L1009-L1027) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15340)

```diff
-   37529: (tt, pt, ht) => {
+   43456: (rr, Wr, or) => {
+     function mr(rr, Wr, or) {
+       return new Promise((mr => {
+         const xr = setTimeout((() => {
+             Vr(), mr(null)
+           }), or),
+           Vr = Wr((() => {
+             clearTimeout(xr);
+             const Wr = rr();
+             mr(null === Wr ? null : function(rr) {
+               if (0 === rr.width || 0 === rr.height) return null;
+               const Wr = document.createElement("canvas");
+               Wr.width = rr.width, Wr.height = rr.height;
+               const or = Wr.getContext("2d");
+               return or ? (or.drawImage(rr, 0, 0), Wr) : null
+             }(Wr))
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15342-L15344` → after: `L1029-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L1029-L1030) · [Before (L15342-L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15342-L15344)

```diff
-       d: () => Lt
-     });
-     const Lt = 10
+       b: () => mr
+     })
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15346` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L1032) · [Before (L15346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15346)

```diff
-   37423: (tt, pt, ht) => {
+   39574: (rr, Wr, or) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15349-L15352` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L1035) · [Before (L15349-L15352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15349-L15352)

```diff
-       g: () => Rt,
-       j: () => Ut,
-       l: () => At,
-       m: () => bt
+       h: () => Vr
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15354-L15358` → after: `L1037-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1037-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L1037-L1044) · [Before (L15354-L15358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15354-L15358)

```diff
-     const Lt = 4194304,
-       Rt = 16777216,
-       At = 25,
-       bt = 4096,
-       Ut = 8192
+     const mr = 4e5,
+       xr = 2;
+ 
+     function Vr(rr, Wr, or) {
+       let [Vr, Zr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Wr], dr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mr, Rr = Math.min(Number.isFinite(or) && or > 0 ? or : 1, xr);
+       const gr = Math.max(0, Vr, rr) * Math.max(0, Zr, Wr) * Rr * Rr;
+       return gr > dr && (Rr *= Math.sqrt(dr / gr)), [Math.max(1, Math.floor(Math.max(0, rr) * Rr)), Math.max(1, Math.floor(Math.max(0, Wr) * Rr))]
+     }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15360-L15378` → after: `L1046-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1046-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L1046-L1053) · [Before (L15360-L15378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15360-L15378)

```diff
-   37417: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => At,
-       f: () => Gt,
-       g: () => Rt,
-       k: () => Ut,
-       o: () => bt,
-       q: () => kt,
-       s: () => et,
-       w: () => mt
-     });
-     var Lt = ht(37423);
-     const Rt = "/v1/part",
-       At = "/v1/finish",
-       bt = "/v1/release",
-       Ut = "/v1/relay",
- ... (3 more removed lines; see GitHub link above)
+   39689: (rr, Wr, or) => {
+     function mr() {
+       return or(39691)
+     }
+ 
+     function xr() {
+       return or(39699)
+     }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15381` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L1056) · [Before (L15381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15381)

```diff
-       return Math.ceil(tt / 16384 * 1e3)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(rr)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L15384-L15385` → after: `L1067-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1067-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/197.js#L1067-L1069) · [Before (L15384-L15385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/197.js#L15384-L15385)

```diff
-   37393: () => {},
-   37523: () => {}
+   39699: (rr, Wr, or) => {
+     rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/198.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/198.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L4)

```diff
-   11632: (tt, pt, ht) => {
+   11417: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L7` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L7-L9) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L7)

```diff
-       f: () => Ut
+       g: () => Zr,
+       i: () => dr,
+       l: () => Rr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L9-L13` → after: `L11-L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L11-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L11-L3427) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L9-L13)

```diff
-     var Lt = ht(856),
-       Rt = ht(2054);
-     class At {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+     var mr = or(25);
+     const xr = "touchSprintChanged";
+     let Vr = !0;
+ 
+     function Zr() {
+       return Vr
+     }
+ 
+     function dr(rr) {
+       rr !== Vr && (Vr = rr, mr.l.Un(xr, rr))
+     }
+ 
+     function Rr(rr, Wr) {
+       return null !== rr && null !== Wr && rr > Wr
+     }
+   },
+ ... (3401 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L15-L17` → after: `L3429-L3588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3429-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3429-L3588) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L15-L17)

```diff
-       mark(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(tt) || this.marks.set(tt, pt)
+     };
+ 
+     function dr(rr) {
+       return {
+         [`${rr} Banner`]: {
+           positions: [{
+             block: `${rr} Banner`,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${rr} Banner Flag|meta|rot1|bot`,
+             x: 0,
+             y: 1,
+             z: 0
+           }]
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L19-L25` → after: `L3590-L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3590-L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3590-L3686) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L19-L25)

```diff
-       markAnswer(tt, pt) {
-         this.mark("ahead" === tt ? "phase_ahead_answered" : "phase_own_answered", pt.at);
-         const ht = "ahead" === tt ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === pt.askedAt || this.asks.has(ht) || this.asks.set(ht, {
-           sentAtMs: pt.askedAt,
-           readAtMs: pt.at
-         })
+     }
+ 
+     function Rr(rr) {
+       const Wr = (0, Vr.dc)(rr);
+       return {
+         [Wr]: {
+           positions: [{
+             block: Wr,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${Wr} Top Left`,
+             x: 0,
+             y: 1,
+             z: 0
+ ... (81 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L27-L34` → after: `L3688-L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3688-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3688-L3765) · [Before (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L27-L34)

```diff
-       arrivals() {
-         return Lt.L.flatMap((tt => {
-           const pt = this.asks.get(tt),
-             ht = void 0 === pt ? void 0 : (0, Rt.d)(pt.sentAtMs, pt.readAtMs);
-           return void 0 === ht ? [] : [
-             [tt, ht]
-           ]
-         }))
+     }
+ 
+     function gr(rr) {
+       const Wr = `_${rr} Back`,
+         or = `_${rr} Dish`;
+       return {
+         [rr]: {
+           positions: [{
+             block: rr,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: Wr,
+             x: 0,
+             y: 0,
+ ... (62 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L36-L43` → after: `L3767-L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3767-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3767-L3789) · [Before (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L36-L43)

```diff
-       marked() {
-         return Lt.L.flatMap((tt => {
-           var pt;
-           const ht = null !== (pt = this.marks.get(tt)) && void 0 !== pt ? pt : bt.marks.get(tt);
-           return void 0 === ht ? [] : [
-             [tt, ht]
-           ]
-         }))
+     }
+ 
+     function Xr(rr) {
+       const Wr = `Small ${rr} Pod`;
+       return {
+         [Wr]: {
+           positions: [{
+             block: Wr,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_Small ${rr} Pod Mid`,
+             x: 0,
+             y: 1,
+             z: 0
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L46` → after: `L3792-L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3792-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3792-L3829) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L46)

```diff
-     const bt = new At;
+     for (const Sr in Zr) {
+       for (const rr of Zr[Sr].positions)
+         if (rr.id = xr.g[rr.block].id, Sr === rr.block && (0 !== rr.x || 0 !== rr.y || 0 !== rr.z)) throw new Error(`Multiblock "${Sr}" has main block "${rr.block}" at non-origin position (${rr.x}, ${rr.y}, ${rr.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       Zr[xr.g[Sr].id] = Zr[Sr]
+     }
+     const nr = {};
+     for (const Sr in Zr)
+       for (const {
+           block: rr,
+           x: Wr,
+           y: or,
+           z: mr
+         }
+         of Zr[Sr].positions) {
+         const Vr = {
+           mainMultiblock: Sr,
+ ... (22 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L49` → after: `L3832-L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3832-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3832-L3833) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L49)

```diff
-       bt.mark(tt)
+       const Wr = mr.g[rr];
+       return !!Wr && rr !== mr.d && !Wr.model && !Wr.ES && !1 !== Wr.solid && !Wr.dU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L52-L57` → after: `L3897-L3901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3897-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3897-L3901) · [Before (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L52-L57)

```diff
-   11629: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       importClientLoad: () => mt,
-       loadWasmPlay: () => rt,
-       loadWasmPlayAhead: () => ft,
-       loadWasmPreviews: () => Kt
+   43131: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => lr,
+       h: () => Rr,
+       j: () => Qr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L59-L66` → after: `L3903-L3907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3903-L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3903-L3907) · [Before (L59-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L59-L66)

```diff
-     var Lt = ht(5543),
-       Rt = ht(2908),
-       At = ht(2695),
-       bt = ht(6639),
-       Ut = ht(4685),
-       Gt = ht(6668),
-       et = ht(11632);
-     let kt = null;
+     var mr = or(11845),
+       xr = or(11879),
+       Vr = or(43140);
+     const Zr = (0, mr.i)("Noticeboard"),
+       dr = (0, mr.i)("Standing Noticeboard|meta|rot4|lrud");
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L68-L69` → after: `L3909-L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3909-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3909-L3910) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L68-L69)

```diff
-     function mt() {
-       return Promise.all([ht.e(101), ht.e(120), ht.e(148), ht.e(275), ht.e(164), ht.e(165), ht.e(281), ht.e(80)]).then((() => ht(45492)))
+     function Rr(rr) {
+       return Zr <= rr && rr <= dr
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L72-L73` → after: `L3918-L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3918-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3918-L3920) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L72-L73)

```diff
-     function Tt() {
-       return Promise.all([ht.e(97), ht.e(101), ht.e(120), ht.e(148), ht.e(275), ht.e(164), ht.e(165), ht.e(250), ht.e(194), ht.e(313), ht.e(119), ht.e(281), ht.e(264), ht.e(348), ht.e(85)]).then((() => ht(45527)))
+     function Ur(rr) {
+       var Wr, or;
+       return "string" === typeof(null === rr || void 0 === rr || null === (Wr = rr.persisted) || void 0 === Wr || null === (or = Wr.shared) || void 0 === or ? void 0 : or.text)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L76-L77` → after: `L3923-L3926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3923-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3923-L3926) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L76-L77)

```diff
-     function Ot() {
-       Promise.all([ht.e(94), ht.e(98), ht.e(95), ht.e(99), ht.e(96), ht.e(97), ht.e(120), ht.e(346), ht.e(347), ht.e(116), ht.e(232), ht.e(282), ht.e(264), ht.e(60)]).then((() => ht(45658))).catch((() => {}))
+     function zr(rr, Wr) {
+       let [or, , mr] = Wr;
+       const [Vr, , Zr] = xr.p[rr][Er];
+       return or * Vr + mr * Zr
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L80-L90` → after: `L3929-L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3929-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3929-L3930) · [Before (L80-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L80-L90)

```diff
-     function rt() {
-       return bt.b.cancelDownloadForJoin(), (0, Ut.b)(), (0, Rt.g)(), (0, Gt.h)(), (0, At.j)(), Ot(), mt().then((tt => {
-         let {
-           startJoinLoad: pt
-         } = tt;
-         pt()
-       }), (() => {})), kt ??= Tt().then((tt => ((0, et.f)("phase_chunk"), tt.startWasmPlay(), (0, et.f)("phase_start"), tt.followPageUiPack((tt => {
-         Lt.b.showGamePack(tt)
-       })), tt)), (tt => {
-         throw kt = null, tt
-       })), kt
+     function Dr(rr, Wr, or) {
+       return or[1] - Wr[1] || zr(rr, Wr) - zr(rr, or)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L93-L96` → after: `L3933-L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3933-L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3933-L3938) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L93-L96)

```diff
-     function ft() {
-       return Ot(), ht.e(140).then((() => ht(45709))).catch((() => {})), Tt().then((() => {
-         (0, et.f)("phase_chunk")
-       }))
+     function pr(rr, Wr, or, Vr, dr) {
+       var Rr;
+       let Xr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr(Wr[0], Wr[1], Wr[2]);
+       if (!(gr[Xr - Zr] & 1 << or)) return null;
+       const [nr, Sr, Er] = xr.p[dr][or], Br = [Wr[0] + nr, Wr[1] + Sr, Wr[2] + Er], Nr = rr(Br[0], Br[1], Br[2]), Ur = null === (Rr = mr.g[Nr]) || void 0 === Rr ? void 0 : Rr.meta;
+       return (null === Ur || void 0 === Ur ? void 0 : Ur.rootId) === Vr && Ur.rot === dr && gr[Nr - Zr] & 1 << (1 ^ or) ? Br : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L99-L102` → after: `L3941-L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L3941-L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/198.js#L3941-L4997) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/198.js#L99-L102)

```diff
-     function Kt() {
-       return Tt().then((tt => {
-         tt.startWasmPreviews(), tt.prefetchWasmPreviews()
-       }))
+     function Kr(rr, Wr, or, Vr) {
+       const Zr = rr(Wr, or, Vr);
+       if (!Rr(Zr)) return null;
+       const {
+         rootId: dr,
+         rot: gr
+       } = mr.g[Zr].meta, nr = (Wr, or) => {
+         let mr = Wr,
+           xr = 1;
+         for (let Vr = pr(rr, mr, or, dr, gr); Vr && xr < Xr; Vr = pr(rr, mr, or, dr, gr)) mr = Vr, xr++;
+         return {
+           end: mr,
+           cells: xr
+         }
+       }, Ur = nr(nr([Wr, or, Vr], Sr).end, Br).end, zr = nr(Ur, Er).cells, [Dr, , Kr] = xr.p[gr][Er];
+       let Lr = 1;
+ ... (1041 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/199.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/199.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df)

#### 1. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/199.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/199.js#L2)

```diff
- export const ids = [199];
+ export const ids = [199, 260];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/199.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/199.js#L4)

```diff
-   11656: (tt, pt, ht) => {
+   40007: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Ur,
+       e: () => Er,
+       h: () => Nr
+     });
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(4122),
+       Zr = or(40019),
+       dr = or(40032),
+       Rr = or(1329),
+       gr = or(40013),
+       Xr = or(40026),
+       nr = or(1425);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L6` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/199.js#L133-L134) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/199.js#L6)

```diff
-       pageBody: () => Lt
+       PlayerProfileAchievements: () => Fr,
+       default: () => Qr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L9-L42` → after: `L459-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L459-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/199.js#L459-L534) · [Before (L9-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/199.js#L9-L42)

```diff
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
-       faq: [{
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
-       }, {
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
-       }, {
-         question: "What happens after your bed is destroyed?",
-         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
-       }, {
-         question: "What do the Bedwars generators do?",
- ... (18 more removed lines; see GitHub link above)
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
+       },
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
+       },
+       damageTaken: {
+         pattern: [45],
+         priority: 3,
+         minGapMs: 250
+       },
+       fishBite: {
+ ... (60 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/200.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/200.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/200.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/200.js#L4)

```diff
-   11664: (tt, pt, ht) => {
+   11505: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L6` → after: `L6-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/200.js#L6-L682) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/200.js#L6)

```diff
-       pageBody: () => Lt
+       default: () => cW
+     });
+     var mr = or(1820),
+       xr = or(20),
+       Vr = or(6467),
+       Zr = or(68),
+       dr = or(1725);
+     var Rr = or(2321),
+       gr = or(1806),
+       Xr = or(1604),
+       nr = or(1329),
+       Sr = or(11511),
+       Er = or(11519),
+       Br = or(11522),
+       Nr = or(2713),
+       Ur = or(684),
+ ... (661 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L9-L32` → after: `L685-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L685-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/200.js#L685-L1003) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/200.js#L9-L32)

```diff
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
-       faq: [{
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
-       }, {
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
-       }, {
-         question: "How is Lucky Bedwars different from normal Bedwars?",
-         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
-       }, {
-         question: "What are Clovers in Lucky Bedwars?",
- ... (8 more removed lines; see GitHub link above)
+       reason: "matchNotKept"
+     };
+     const xr = "replays/m/",
+       Vr = "A-Za-z0-9_",
+       Zr = new RegExp(`^${xr.replace(/\//g,"\\/")}\\d{8}\\/[${Vr}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var dr = or(684),
+       Rr = or(1793),
+       gr = or(113),
+       Xr = or(1270),
+       nr = or(11536);
+ 
+     function Sr() {
+       const rr = gr.currentUrl.getSearchParam(gr.MATCH_REPLAY_PARAM);
+       return null === rr ? null : (gr.currentUrl.removeSearchParam(gr.MATCH_REPLAY_PARAM), function(rr) {
+         return "string" === typeof rr && Zr.test(rr)
+       }(rr) ? rr : null)
+ ... (303 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/201.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/201.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L7` → after: `L4-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L793) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L7)

```diff
-   11667: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       pageBody: () => Lt
-     });
+   37536: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => cr,
+       g: () => br,
+       k: () => tr,
+       n: () => Gr
+     });
+     var mr = or(68),
+       xr = or(412),
+       Vr = or(3951),
+       Zr = or(1733),
+       dr = or(1644),
+       Rr = or(1329),
+       gr = or(20),
+       Xr = or(37543),
+       nr = or(37548),
+ ... (774 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L9-L38` → after: `L795-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L795-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/201.js#L795-L977) · [Before (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/201.js#L9-L38)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
-       faq: [{
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
-       }, {
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
-       }, {
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
-       }, {
-         question: "What are the best Skywars kits?",
- ... (14 more removed lines; see GitHub link above)
+       top: null,
+       bottom: null,
+       belowToasts: null
+     };
+ 
+     function ar(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
+         or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [dr, gr] = (0, mr.useState)(Fr), Xr = (0, mr.useRef)(null);
+       return (0, mr.useLayoutEffect)((() => {
+         if (!rr) return;
+         const mr = new ResizeObserver((() => {
+           lr()
+         }));
+         mr.observe(rr), Wr && Wr !== rr && mr.observe(Wr);
+ ... (167 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/202.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/202.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783)

#### 1. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L4-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/202.js#L4-L52) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/202.js#L4)

```diff
-   11671: (tt, pt, ht) => {
+   11549: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Vr,
+       f: () => dr
+     });
+     var mr = or(852),
+       xr = or(1981);
+     class Vr {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(rr) || this.marks.set(rr, Wr)
+       }
+       markAnswer(rr, Wr) {
+ ... (33 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L6` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/202.js#L54-L57) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/202.js#L6)

```diff
-       pageBody: () => Lt
+       importClientLoad: () => nr,
+       loadWasmPlay: () => Br,
+       loadWasmPlayAhead: () => Nr,
+       loadWasmPreviews: () => Ur
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L8-L35` → after: `L59-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L59-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/202.js#L59-L102) · [Before (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/202.js#L8-L35)

```diff
-     const Lt = {
-       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
-       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
-       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
-       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
-       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
-       faq: [{
-         question: "What is Lucky Towers?",
-         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
-       }, {
-         question: "How do you win in Bloxd Lucky Towers?",
-         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
-       }, {
-         question: "How often do you get items in Lucky Towers?",
-         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
-       }, {
- ... (12 more removed lines; see GitHub link above)
+     var mr = or(5505),
+       xr = or(2902),
+       Vr = or(2654),
+       Zr = or(6430),
+       dr = or(4717),
+       Rr = or(6469),
+       gr = or(11549);
+     let Xr = null;
+ 
+     function nr() {
+       return Promise.all([or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(173), or.e(81)]).then((() => or(42006)))
+     }
+ 
+     function Sr() {
+       return Promise.all([or.e(100), or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(251), or.e(173), or.e(103), or.e(275), or.e(282), or.e(123), or.e(310), or.e(88)]).then((() => or(42053)))
+     }
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/203.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/203.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [203];
+ export const ids = [202, 203];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L90) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/203.js#L4)

```diff
-   11680: (tt, pt, ht) => {
+   11549: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Vr,
+       f: () => dr
+     });
+     var mr = or(852),
+       xr = or(1981);
+     class Vr {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(rr) || this.marks.set(rr, Wr)
+       }
+       markAnswer(rr, Wr) {
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L6-L35` → after: `L92-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L92-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/203.js#L92-L275) · [Before (L6-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/203.js#L6-L35)

```diff
-       pageBody: () => Lt
-     });
-     const Lt = {
-       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
-       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
-       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
-       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
-       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
-       faq: [{
-         question: "What is Lucky Blocks Battlegrounds?",
-         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
-       }, {
-         question: "How do you win Lucky Blocks Battlegrounds?",
-         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
-       }, {
-         question: "How do I get Lucky Blocks?",
- ... (14 more removed lines; see GitHub link above)
+       importClientLoad: () => nr,
+       loadWasmPlay: () => Br,
+       loadWasmPlayAhead: () => Nr,
+       loadWasmPreviews: () => Ur
+     });
+     var mr = or(5505),
+       xr = or(2902),
+       Vr = or(2654),
+       Zr = or(6430),
+       dr = or(4717),
+       Rr = or(6469),
+       gr = or(11549);
+     let Xr = null;
+ 
+     function nr() {
+       return Promise.all([or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(173), or.e(81)]).then((() => or(42006)))
+ ... (168 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/204.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/204.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/204.js#L4)

```diff
-   11682: (tt, pt, ht) => {
+   11577: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/204.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/204.js#L9-L13)

```diff
-       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
-       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
-       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
-       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
-       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/204.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/204.js#L15-L16)

```diff
-         question: "What is Bloxd Survival?",
-         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/204.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/204.js#L18-L19)

```diff
-         question: "How do I protect my base in Bloxd Survival?",
-         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/204.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/204.js#L21-L22)

```diff
-         question: "Why did my build disappear?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/204.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/204.js#L24-L25)

```diff
-         question: "Is stealing and griefing allowed in Bloxd Survival?",
-         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
+         question: "What do the Bedwars generators do?",
+         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/204.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/204.js#L27-L28)

```diff
-         question: "Can I make a private server in Bloxd Survival?",
-         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
+         question: "What modes can I play in Bloxd Bedwars?",
+         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/204.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/204.js#L30-L31)

```diff
-         question: "What happens if I log out during a fight?",
-         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+         question: "What are match modifiers?",
+         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/204.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/204.js#L33-L34)

```diff
-         question: "Will my world still be there tomorrow?",
-         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
+         question: "Can I attack my teammates?",
+         answer: "No, you can't attack players on your own team."
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L36-L37` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/204.js#L36-L40) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/204.js#L36-L37)

```diff
-         question: "Which Bloxd survival mode should I play?",
-         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
+         question: "How many Bedwars maps are there?",
+         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
+       }, {
+         question: "What's the difference between Bedwars and Lucky Bedwars?",
+         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/205.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/205.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/205.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/205.js#L4)

```diff
-   11684: (tt, pt, ht) => {
+   11580: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/205.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/205.js#L9-L13)

```diff
-       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
-       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
-       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
-       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
-       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/205.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/205.js#L15-L16)

```diff
-         question: "What is Bloxd Peaceful?",
-         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/205.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/205.js#L18-L19)

```diff
-         question: "Can you die in Bloxd Peaceful?",
-         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/205.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/205.js#L21-L22)

```diff
-         question: "Is there PvP in Bloxd Peaceful?",
-         answer: "There isn't. Players can't attack each other in Peaceful."
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/205.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/205.js#L24-L25)

```diff
-         question: "Are there mobs in Bloxd Peaceful?",
-         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
+         question: "What are Clovers in Lucky Bedwars?",
+         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/205.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/205.js#L27-L28)

```diff
-         question: "What's the difference between Peaceful and Survival in Bloxd?",
-         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
+         question: "What's inside Evil Lucky Blocks?",
+         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L30-L40` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/205.js#L30-L31) · [Before (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/205.js#L30-L40)

```diff
-         question: "Is Bloxd Peaceful good for beginners?",
-         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
-       }, {
-         question: "Can I play Bloxd Peaceful with friends?",
-         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
-       }, {
-         question: "How do I keep my builds safe in Peaceful?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
-       }, {
-         question: "How do I save my progress in Bloxd Peaceful?",
-         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
+         question: "What are the Lucky Bedwars events?",
+         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/206.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/206.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/206.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/206.js#L4)

```diff
-   11691: (tt, pt, ht) => {
+   11582: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/206.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/206.js#L9-L13)

```diff
-       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
-       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
-       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
-       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
-       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
+       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
+       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
+       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
+       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/206.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/206.js#L15-L16)

```diff
-         question: "What is Bloxd Day and Night Survival?",
-         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
+         question: "What is Bloxd Skywars?",
+         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/206.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/206.js#L18-L19)

```diff
-         question: "How do I stop monsters spawning near my base in Bloxd?",
-         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
+         question: "How do you win in Skywars?",
+         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/206.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/206.js#L21-L22)

```diff
-         question: "How do I skip the night in Day & Night Survival?",
-         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
+         question: "Can I play Skywars in my browser?",
+         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/206.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/206.js#L24-L25)

```diff
-         question: "What happens to monsters when the sun comes up?",
-         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
+         question: "What are the best Skywars kits?",
+         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/206.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/206.js#L27-L28)

```diff
-         question: "How are Days Survived counted?",
-         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
+         question: "What do perks do in Bloxd Skywars?",
+         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/206.js#L30-L37) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/206.js#L30-L31)

```diff
-         question: "Can I change the day and night settings on my own server?",
-         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
+         question: "How do I get Gold in Skywars?",
+         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
+       }, {
+         question: "How many players fit in one Skywars match?",
+         answer: "Up to 12 players fight it out in each free-for-all match."
+       }, {
+         question: "What does the compass do in Skywars?",
+         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/207.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/207.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/207.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/207.js#L4)

```diff
-   11700: (tt, pt, ht) => {
+   11589: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/207.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/207.js#L9-L13)

```diff
-       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
-       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
-       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
-       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
-       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
+       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
+       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
+       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
+       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
+       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/207.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/207.js#L15-L16)

```diff
-         question: "What is Bloxd Survival with Guns?",
-         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
+         question: "What is Lucky Towers?",
+         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/207.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/207.js#L18-L19)

```diff
-         question: "How do you make a gun in Bloxd Survival with Guns?",
-         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
+         question: "How do you win in Bloxd Lucky Towers?",
+         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/207.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/207.js#L21-L22)

```diff
-         question: "How many guns are there in Survival with Guns?",
-         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
+         question: "How often do you get items in Lucky Towers?",
+         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/207.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/207.js#L24-L25)

```diff
-         question: "Do mobs carry guns in Bloxd?",
-         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
+         question: "What items can you get in Lucky Towers?",
+         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/207.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/207.js#L27-L28)

```diff
-         question: "Can my pets use guns?",
-         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
+         question: "Which random events can happen in Lucky Towers?",
+         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/207.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/207.js#L30-L31)

```diff
-         question: "Can I turn guns on in a private server?",
-         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
+         question: "Which maps are in Lucky Towers?",
+         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/207.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/207.js#L33-L34)

```diff
-         question: "How is Survival with Guns different from regular Survival?",
-         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
+         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
+         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/208.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/208.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/208.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/208.js#L4)

```diff
-   11707: (tt, pt, ht) => {
+   11596: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/208.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/208.js#L9-L13)

```diff
-       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
-       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
-       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
-       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
-       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
+       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
+       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
+       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
+       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
+       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/208.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/208.js#L15-L16)

```diff
-         question: "What is Bloxd Creative?",
-         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
+         question: "What is Lucky Blocks Battlegrounds?",
+         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/208.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/208.js#L18-L19)

```diff
-         question: "Can you fly in Bloxd Creative?",
-         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
+         question: "How do you win Lucky Blocks Battlegrounds?",
+         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/208.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/208.js#L21-L22)

```diff
-         question: "What is Superflat in Bloxd?",
-         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
+         question: "How do I get Lucky Blocks?",
+         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/208.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/208.js#L24-L25)

```diff
-         question: "How do I make a free build server in Bloxd?",
-         answer: "Start your own private lobby for free and invite your friends. As the owner you also get extra tools like WorldBuilder."
+         question: "What is the Ultra Lucky Block?",
+         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/208.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/208.js#L27-L28)

```diff
-         question: "Can you use TNT in Bloxd Creative?",
-         answer: "Not in public Creative worlds. You can't take explosives from the menu or craft them, so nobody can blow up other people's builds."
+         question: "What's inside Bloxd lucky blocks?",
+         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/208.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/208.js#L30-L31)

```diff
-         question: "Why did my build disappear in Bloxd Creative?",
-         answer: "In public lobbies, blocks near spawn reset every few hours; a message shows when you cross the edge of that area. Build further away, use Teleport To Fresh Land, or start a private build server, where nothing resets unless its owner turns on Enable Spawn Reset."
+         question: "Can other players attack me in my base?",
+         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/208.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/208.js#L33-L34)

```diff
-         question: "What's the difference between Creative and Plots?",
-         answer: "Creative is an open shared world. You build wherever you want and guard areas with Protectors. In Plots you claim your own 91\xd791 plot that only you and the players you add can change, and it's saved for good once you've changed 500 blocks."
+         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
+         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/209.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/209.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/209.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/209.js#L4)

```diff
-   11713: (tt, pt, ht) => {
+   11599: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/209.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/209.js#L9-L13)

```diff
-       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
-       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
-       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
-       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
-       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
+       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
+       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
+       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
+       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
+       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/209.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/209.js#L15-L16)

```diff
-         question: "What is Bloxd Plots?",
-         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
+         question: "What is Bloxd Survival?",
+         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/209.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/209.js#L18-L19)

```diff
-         question: "How do I save my plot in Bloxd Plots?",
-         answer: "Change at least 500 blocks on it. From then on your plot is saved permanently. Plots that haven't been saved yet can be reset."
+         question: "How do I protect my base in Bloxd Survival?",
+         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/209.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/209.js#L21-L22)

```diff
-         question: "How do I build with friends in Bloxd Plots?",
-         answer: "Use Add Player to Plot to give a friend access. They can find it with Go To Shared Plot, and you can remove them whenever you want."
+         question: "Why did my build disappear?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/209.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/209.js#L24-L25)

```diff
-         question: "Can other players break my build?",
-         answer: "No. Only you and the players you've added can change blocks on your plot. Changed your mind about someone? Use Remove Player from Plot."
+         question: "Is stealing and griefing allowed in Bloxd Survival?",
+         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/209.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/209.js#L27-L28)

```diff
-         question: "How big is a plot in Bloxd Plots?",
-         answer: "Each plot is a 91\xd791 block build area with no height limit. Roads 5 blocks wide run between them."
+         question: "Can I make a private server in Bloxd Survival?",
+         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/209.js#L30-L37) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/209.js#L30-L31)

```diff
-         question: "How many plots can one player own?",
-         answer: "Up to 5 each."
+         question: "What happens if I log out during a fight?",
+         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+       }, {
+         question: "Will my world still be there tomorrow?",
+         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
+       }, {
+         question: "Which Bloxd survival mode should I play?",
+         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/210.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/210.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/210.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/210.js#L4)

```diff
-   11719: (tt, pt, ht) => {
+   11601: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/210.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/210.js#L9-L13)

```diff
-       whatIs: ["It all starts on one tiny island floating high in the sky. In Bloxd Skyblock, that little island becomes a full RPG. You'll level up skills, take on quests, beat dungeon bosses and trade at the auction house, and bit by bit your island turns into something special … [truncated]
-       howToPlay: ["Your first quest is an easy one. Gather logs on your island, craft a bridge and cross to the portal to get to the Hub. That's where everyone hangs out. Up Dog the auctioneer runs the Open Market, so you can buy and sell items with other players there. The Banke … [truncated]
-       features: ["Your Own Private Sky Island to Grow and Decorate", "5 Skills to Level Up: Foraging, Combat, Mining, Farming and Fishing", "Quests That Give You an Axe, Sword, Pickaxe, Hoe and Fishing Rod", "Explore the Hub, Manor Farm, Cragrock Mines and the Dungeons", "Timed D … [truncated]
-       tips: ["Do the skill starter quests early. The tools they give you make everything faster", "Level up Combat before you go into the Dungeons, since every level adds extra damage", "Start each dungeon on Easy and work your way up to Insane", "You can only trade in the Hub, s … [truncated]
-       similarGames: ["classic_survival", "oneBlock", "skyIslands", "survivalFactory"],
+       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
+       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
+       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
+       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
+       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/210.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/210.js#L15-L16)

```diff
-         question: "What is Bloxd Skyblock?",
-         answer: "It's a Skyblock RPG. You grow your own private sky island, level up skills, do quests, trade at the auction house and fight dungeon bosses."
+         question: "What is Bloxd Peaceful?",
+         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/210.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/210.js#L18-L19)

```diff
-         question: "How do you play Bloxd Skyblock?",
-         answer: "Gather some logs, craft a bridge and cross to the portal to reach the Hub. After that, follow the quests, level your skills and go exploring in Manor Farm, Cragrock Mines and the Dungeons."
+         question: "Can you die in Bloxd Peaceful?",
+         answer: "No. There's no health bar, so mobs and other players can't hurt you."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/210.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/210.js#L21-L22)

```diff
-         question: "What skills are in Bloxd Skyblock?",
-         answer: "Five of them: Foraging, Combat, Mining, Farming and Fishing. You level each one just by doing it, so breaking ores levels Mining and catching fish levels Fishing."
+         question: "Is there PvP in Bloxd Peaceful?",
+         answer: "There isn't. Players can't attack each other in Peaceful."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/210.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/210.js#L24-L25)

```diff
-         question: "What are the Dungeons in Bloxd Skyblock?",
-         answer: "Timed challenges like the Crumbling Crypt and the Frozen Hollow. You fight through the rooms and then face a boss, such as the Gravewarden or the Frostbound Knight. You can play each dungeon on Easy, Medium, Hard or Insane, and your best times are saved."
+         question: "Are there mobs in Bloxd Peaceful?",
+         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/210.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/210.js#L27-L28)

```diff
-         question: "How do I trade in Bloxd Skyblock?",
-         answer: "Find Up Dog the auctioneer in the Hub and open the Open Market. That's where you buy and sell items with other players, and it only works in the Hub."
+         question: "What's the difference between Peaceful and Survival in Bloxd?",
+         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/210.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/210.js#L30-L31)

```diff
-         question: "Can I visit other players' islands?",
-         answer: "You can. Type /visit and a player's name, as long as they're in the same game and their island is open. Owners pick who's allowed in, and /home brings you back to your own island."
+         question: "Is Bloxd Peaceful good for beginners?",
+         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/210.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/210.js#L33-L34)

```diff
-         question: "What happened at Cragrock Mines?",
-         answer: "A huge meteor crashed into it, and the dwarves who live there need your help. Take the portal from the Hub, explore the mines and dig for ores."
+         question: "Can I play Bloxd Peaceful with friends?",
+         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L36-L37` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/210.js#L36-L40) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/210.js#L36-L37)

```diff
-         question: "Does my island save between sessions?",
-         answer: "Yep. Your island, skills, Gold Coins, quests and dungeon progress all save. Log in to an account so nothing gets lost if your browser data is cleared."
+         question: "How do I keep my builds safe in Peaceful?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
+       }, {
+         question: "How do I save my progress in Bloxd Peaceful?",
+         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/211.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/211.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327)

#### 1. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/211.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/211.js#L4)

```diff
-   11724: (tt, pt, ht) => {
+   11609: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/211.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/211.js#L9-L13)

```diff
-       whatIs: ["One block, floating in the sky, with a nametag that says \"I'm your One Block, break me!\" That's how every Bloxd One Block island starts. Break it and it comes straight back as something new, so you keep getting blocks, items and chests. Survive up there, unlock  … [truncated]
-       howToPlay: ["Break your One Block. Then break it again. And again. The more blocks you mine, the more phases you unlock, from the Forest and Plains right up to the Moon and beyond. Each phase changes what your block turns into, so there's always something new popping up. On … [truncated]
-       features: ["19 Phases to Unlock, from Forest to the Abyss", "Super Mining, Super Digging and Mega Chop Skills", "One Village Hub with Shops, a Bank and Treasure Chests", "Daily and Weekly Quests", "Painter's, Monster Hunter's and Farmer's Guilds", "Chat Events like Trivia,  … [truncated]
-       tips: ["Open every chest you find. That's where your Gold Coins come from.", "Put your coins in the bank, where your balance stays safe forever.", "Save 1,000, 50,000 or 1,000,000 coins in the bank to unlock gold portal skins.", "Level up your skills, then right click to us … [truncated]
-       similarGames: ["skyblock", "skyIslands", "classic_survival"],
+       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
+       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
+       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
+       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
+       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/211.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/211.js#L15-L16)

```diff
-         question: "What is Bloxd One Block?",
-         answer: "A sky challenge where you start on a single floating block. Break it to get new blocks, items and chests, unlock phases and grow your island into an empire."
+         question: "What is Bloxd Day and Night Survival?",
+         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/211.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/211.js#L18-L19)

```diff
-         question: "Is Bloxd One Block a skyblock game?",
-         answer: "Sort of. You start with one block in the sky and build everything from there. Bloxd Skyblock is a different mode, though: that one's an RPG with skills, quests and dungeons, while One Block is all about breaking your block to unlock 19 phases."
+         question: "How do I stop monsters spawning near my base in Bloxd?",
+         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/211.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/211.js#L21-L22)

```diff
-         question: "How many phases are in Bloxd One Block?",
-         answer: "19, from Forest and Plains through Ocean, Desert and Dungeon to the Moon, the Canyon and the Abyss. Mine enough blocks to unlock each one. When you've got them all, you can change phase."
+         question: "How do I skip the night in Day & Night Survival?",
+         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/211.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/211.js#L24-L25)

```diff
-         question: "How do I get to the Hub in One Block?",
-         answer: "Grab 3 Gold Coins from chests, bridge over to the portal island nearby and walk into your portal. Type /home to come back."
+         question: "What happens to monsters when the sun comes up?",
+         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/211.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/211.js#L27-L28)

```diff
-         question: "Where do One Block coins come from?",
-         answer: "Chests from your One Block and the Hub treasure chests, daily and weekly quests, or watching an ad for coins."
+         question: "How are Days Survived counted?",
+         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/211.js#L30-L31) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/211.js#L30-L34)

```diff
-         question: "How do I open my portal in One Block?",
-         answer: "Type /open in chat. You can also add visitors in your island access settings, even if your portal is closed."
-       }, {
-         question: "Can I have more than one island?",
-         answer: "Yes. The Island Manager lets you create new islands, rename them, load another save or delete one, up to a maximum number of islands."
+         question: "Can I change the day and night settings on my own server?",
+         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/212.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/212.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/212.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/212.js#L4)

```diff
-   11726: (tt, pt, ht) => {
+   11611: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/212.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/212.js#L9-L13)

```diff
-       whatIs: ["Claim an island, grab the loot and fight for every diamond you can get. Bloxd Sky Islands is a scored PvP match across floating islands, where you explore, mine resources and battle for diamonds and glory. Each phase brings better loot, and whoever has the highest … [truncated]
-       howToPlay: ["Place your Protector on an island to claim it. Other players can't change blocks or open chests there, and you'll always respawn on it. You only get one island at a time, but you can release it and claim another later. Then off you go to explore, mine and grab  … [truncated]
-       features: ["Solo, Teams, Blitz and PvE Modes", "Claim Your Own Island with a Protector", "4 Phases: Gather, Arms Race, Escalation and Chaos", "Bows, Explosives, Guns, Rockets and Diamond Gear", "Loot Drops, Diamond Surges and Diamond Bounties", "Quests, Perks and Buried Tre … [truncated]
-       tips: ["Claim an island early so you've got a safe base to respawn on", "Grab tools and resources during Gather, before the big fights kick off", "Hang on to your diamonds. They count towards your score", "Watch the loot timer and get to new drops first", "Don't camp on the … [truncated]
-       similarGames: ["skywars", "bedwars", "skyblock", "oneBlock"],
+       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
+       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
+       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
+       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
+       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/212.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/212.js#L15-L16)

```diff
-         question: "What is Bloxd Sky Islands?",
-         answer: "A round-based PvP mode. You claim a floating island, gear up through four phases and battle other players for the top score."
+         question: "What is Bloxd Survival with Guns?",
+         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/212.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/212.js#L18-L19)

```diff
-         question: "How is the winner decided in Bloxd Sky Islands?",
-         answer: "Whoever has the highest score when time runs out. Score is your kills plus the diamonds you're holding, and in Teams the highest-scoring team takes it."
+         question: "How do you make a gun in Bloxd Survival with Guns?",
+         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/212.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/212.js#L21-L22)

```diff
-         question: "How do I claim an island in Sky Islands?",
-         answer: "Put your Protector down on an island. Nobody else can change its blocks or open its chests, and you'll always respawn there."
+         question: "How many guns are there in Survival with Guns?",
+         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/212.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/212.js#L24-L25)

```diff
-         question: "Which modes does Sky Islands have?",
-         answer: "Solo, Teams, Blitz (a faster match) and PvE. In PvE your score comes from mob kills instead of player kills, so you claim an island and go after mobs."
+         question: "Do mobs carry guns in Bloxd?",
+         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/212.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/212.js#L27-L28)

```diff
-         question: "Where do you find diamonds in Sky Islands?",
-         answer: "Mine them, grab them from loot drops and Diamond Surges, or win fights for them. Players drop some of their diamonds when they're knocked out."
+         question: "Can my pets use guns?",
+         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L30-L31` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/212.js#L30-L34) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/212.js#L30-L31)

```diff
-         question: "What is a diamond bounty?",
-         answer: "If you're one of the top three scorers and you stay on the diamond island too long, you get a bounty and hunters can see you. Move to another island to get rid of it."
+         question: "Can I turn guns on in a private server?",
+         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
+       }, {
+         question: "How is Survival with Guns different from regular Survival?",
+         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/213.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/213.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/213.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/213.js#L4)

```diff
-   11735: (tt, pt, ht) => {
+   11614: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/213.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/213.js#L9-L13)

```diff
-       whatIs: ["The world is ending, and the only way out is up. Bloxd Build a Factory is the original factory mode on Bloxd. You automate a factory, build a rocket and launch it to escape before time runs out. It's a race against everyone else in your world, the fastest launches … [truncated]
-       howToPlay: ["Place your first Chest (or bed) and you'll get an Auto Miner and, in public lobbies, a Protector. Craft some Pipes and hook the Auto Miner up to the Chest. Open the Auto Miner, put some Coal in to fuel it, and now it mines for you.", "Next up, craft an Extracto … [truncated]
-       features: ["Factory Automation with a Rocket Race at the End", "Auto Miners, Auto Crafters and Auto Harvesters", "Pipes, Extractor, Splitter, Filter and Merger Pipes", "Solar Panels and Wire for Power", "Leaderboard for Best Launch Time and Rocket Stage", "Fresh World Every … [truncated]
-       tips: ["Follow the tutorial and you'll have your first Auto Miner running in no time", "Keep your Auto Miners topped up with Coal so they never stop", "Use Extractor Pipes to feed Chests into your Auto Crafters", "Filter and Splitter Pipes sort items into the right machines … [truncated]
-       similarGames: ["buildAFactory2", "skyblock", "oneBlock", "classic_survival"],
+       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
+       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
+       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
+       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
+       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/213.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/213.js#L15-L16)

```diff
-         question: "What is Bloxd Build a Factory?",
-         answer: "A factory automation race. You automate your factory, build a rocket and try to escape the dying world as fast as you can."
+         question: "What is Bloxd Creative?",
+         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/213.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/213.js#L18-L19)

```diff
-         question: "How do you build a rocket in Bloxd Build a Factory?",
-         answer: "Place your Rocket Ship from your inventory, then feed it resources from your factory to upgrade it stage by stage. Once it's finished, launch it to beat the game."
+         question: "Can you fly in Bloxd Creative?",
+         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/213.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/213.js#L21-L22)

```diff
-         question: "What's the goal in Build a Factory?",
-         answer: "Launch a rocket and escape the dying world. Your final time gets saved, and the quickest launches end up on the leaderboard."
+         question: "What is Superflat in Bloxd?",
+         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/213.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/213.js#L24-L25)

```diff
-         question: "How often does the Build a Factory world reset?",
-         answer: "Every 6 hours. After you launch, you can jump into another lobby and play again, or hang around until your world resets."
+         question: "How do I make a free build server in Bloxd?",
+         answer: "Start your own private lobby for free and invite your friends. As the owner you also get extra tools like WorldBuilder."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/213.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/213.js#L27-L28)

```diff
-         question: "What is the Persistent world in Build a Factory?",
-         answer: "It's a Build a Factory world that never resets. You can build up to 5 Auto Miners, 5 Auto Crafters and 5 Auto Harvesters per chunk, and you launch rockets to climb the leaderboard and reach the Moon."
+         question: "Can you use TNT in Bloxd Creative?",
+         answer: "Not in public Creative worlds. You can't take explosives from the menu or craft them, so nobody can blow up other people's builds."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/213.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/213.js#L30-L31)

```diff
-         question: "How do you get to the Moon in Build a Factory?",
-         answer: "In the Persistent world, launch a rocket. You'll land on the Moon, where you can mine Lunite. No rocket to get back? Open the shop to return home."
+         question: "Why did my build disappear in Bloxd Creative?",
+         answer: "In public lobbies, blocks near spawn reset every few hours; a message shows when you cross the edge of that area. Build further away, use Teleport To Fresh Land, or start a private build server, where nothing resets unless its owner turns on Enable Spawn Reset."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/213.js#L33-L34) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/213.js#L33-L37)

```diff
-         question: "What does Lunite do?",
-         answer: "You use it to craft Lunite Auto Miners, Auto Crafters and Auto Harvesters. They run 1.5\xd7 faster, and the Lunite Auto Crafter and Auto Harvester can sometimes give you extra items."
-       }, {
-         question: "What's the difference between Build a Factory and Build a Factory 2?",
-         answer: "Build a Factory is a race to launch a rocket in a shared world that resets. In Build a Factory 2 you get your own floating factory island that you grow at your own pace."
+         question: "What's the difference between Creative and Plots?",
+         answer: "Creative is an open shared world. You build wherever you want and guard areas with Protectors. In Plots you claim your own 91\xd791 plot that only you and the players you add can change, and it's saved for good once you've changed 500 blocks."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/214.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/214.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/214.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/214.js#L4)

```diff
-   11741: (tt, pt, ht) => {
+   11621: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/214.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/214.js#L9-L13)

```diff
-       whatIs: ["Build machines on your own floating island and watch them work! That's Bloxd Build a Factory 2 in one line. You mine ore, link your machines up with conveyor belts and turn a couple of drills into a massive, fully automated factory. Never played a factory game bef … [truncated]
-       howToPlay: ["Use your Workbench to make a Machine Bench. Build a Burner Drill, stick it on an ore Deposit and give it fuel, and it starts mining by itself. Belt the ore into a Crusher to turn it into Grit (that's crushed ore), then into a Smelter to make bars. From there yo … [truncated]
-       features: ["Your Own Floating Factory Island", "Conveyor Belts, Fast Belts, Splitters, Sorting Gates, Belt Lifts and Tunnels", "Drills, Crushers, Smelters, Presses, Wire Mills, Assemblers and More", "Tier Up Your Core to Unlock New Machines, Then Build the Star Spire", "Pow … [truncated]
-       tips: ["Use Deposit Seeds to grow Deposits that never run out", "Crush ore into Grit before you smelt it and you'll get twice the bars", "Teach a Sorting Gate an item and it'll send that item down its own belt", "A Power Coupler makes Crushers, Smelters and Alloy Kilns twic … [truncated]
-       similarGames: ["survivalFactory", "skyblock", "oneBlock", "classic_survival"],
+       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
+       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
+       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
+       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
+       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/214.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/214.js#L15-L16)

```diff
-         question: "What is Build a Factory 2 on Bloxd?",
-         answer: "An idle factory builder. You build machines on your own floating island, connect them with conveyor belts and let them make everything for you."
+         question: "What is Bloxd Plots?",
+         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/214.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/214.js#L18-L19)

```diff
-         question: "Is Build a Factory 2 an idle factory game?",
-         answer: "Partly. Once it's set up, your factory runs by itself while you explore the Wilds or plan your next build. It pauses while you're offline and carries on where it stopped when you come back."
+         question: "How do I save my plot in Bloxd Plots?",
+         answer: "Change at least 500 blocks on it. From then on your plot is saved permanently. Plots that haven't been saved yet can be reset."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/214.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/214.js#L21-L22)

```diff
-         question: "How do I unlock new machines in Build a Factory 2?",
-         answer: "Tier up your Core by giving it the parts it asks for, like Motors and, later on, Logic Boards. Every new tier unlocks more machines and items."
+         question: "How do I build with friends in Bloxd Plots?",
+         answer: "Use Add Player to Plot to give a friend access. They can find it with Go To Shared Plot, and you can remove them whenever you want."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/214.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/214.js#L24-L25)

```diff
-         question: "What's the best way to power my factory?",
-         answer: "You've got a few options. Burn Coal or Charcoal in a Generator, build Solar Panels (they keep running at night at half power), or run Volt Engines on Voltite Cells for loads of power. Add Charge Vaults to store more."
+         question: "Can other players break my build?",
+         answer: "No. Only you and the players you've added can change blocks on your plot. Changed your mind about someone? Use Remove Player from Plot."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/214.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/214.js#L27-L28)

```diff
-         question: "What are the Wilds?",
-         answer: "The land below your island. Drop down to mine rare ore, loot ruin chests for Salvage, explore the Old Works and break fallen comets for Comet Cores."
+         question: "How big is a plot in Bloxd Plots?",
+         answer: "Each plot is a 91\xd791 block build area with no height limit. Roads 5 blocks wide run between them."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/214.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/214.js#L30-L31)

```diff
-         question: "Can friends help build my factory?",
-         answer: "Definitely. Invite friends to a shared co-op island, or use /visit to have a look around other players' islands."
+         question: "How many plots can one player own?",
+         answer: "Up to 5 each."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/215.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/215.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166)

#### 1. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/215.js#L4)

```diff
-   11749: (tt, pt, ht) => {
+   11623: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/215.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/215.js#L9-L13)

```diff
-       whatIs: ["Build a home, earn some gold and take life at your own pace. Bloxd Greenville is a chill social sandbox and life sim set in a busy little town. You work jobs around town, buy a car, do up your house and hang out with other players, and there's no rush to do any of … [truncated]
-       howToPlay: ["You start with a free house on your own plot in town. Then pick a job: drill for ore at the Quarry and sell it to Nugget, blast buildings at the Demolition Yard, harvest crops for Tillie at Greenville Farm or chop trees for Timbertooth at the Lumber Mill. At Gr … [truncated]
-       features: ["Unlock and Switch Between Houses on Your Own Plot", "Build Your Own House on an Empty Plot", "5 Jobs to Level Up: Market, Demolition, Mining, Woodcutting and Farming", "Buy Cars at the Dealership and Call Them to You", "Fast Travel to Every Job You've Visited",  … [truncated]
-       tips: ["Rest in your bed when your energy drops. Low energy means lower earnings.", "A better bed means bigger earnings, so upgrade it when you can", "At the Quarry, press F when your backpack's full to go straight back to Nugget", "Golden crops are worth far more than plai … [truncated]
-       similarGames: ["plots", "classic_creative", "fishing", "classic"],
+       whatIs: ["It all starts on one tiny island floating high in the sky. In Bloxd Skyblock, that little island becomes a full RPG. You'll level up skills, take on quests, beat dungeon bosses and trade at the auction house, and bit by bit your island turns into something special … [truncated]
+       howToPlay: ["Your first quest is an easy one. Gather logs on your island, craft a bridge and cross to the portal to get to the Hub. That's where everyone hangs out. Up Dog the auctioneer runs the Open Market, so you can buy and sell items with other players there. The Banke … [truncated]
+       features: ["Your Own Private Sky Island to Grow and Decorate", "5 Skills to Level Up: Foraging, Combat, Mining, Farming and Fishing", "Quests That Give You an Axe, Sword, Pickaxe, Hoe and Fishing Rod", "Explore the Hub, Manor Farm, Cragrock Mines and the Dungeons", "Timed D … [truncated]
+       tips: ["Do the skill starter quests early. The tools they give you make everything faster", "Level up Combat before you go into the Dungeons, since every level adds extra damage", "Start each dungeon on Easy and work your way up to Insane", "You can only trade in the Hub, s … [truncated]
+       similarGames: ["classic_survival", "oneBlock", "skyIslands", "survivalFactory"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/215.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/215.js#L15-L16)

```diff
-         question: "What is Bloxd Greenville?",
-         answer: "A town life sim where you build a home, earn gold from jobs around town and hang out with other players."
+         question: "What is Bloxd Skyblock?",
+         answer: "It's a Skyblock RPG. You grow your own private sky island, level up skills, do quests, trade at the auction house and fight dungeon bosses."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/215.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/215.js#L18-L19)

```diff
-         question: "How do I earn gold in Greenville?",
-         answer: "Work a job: sell ore to Nugget at the Quarry, blast buildings at the Demolition Yard, fill orders for Tillie and Timbertooth, or help out at Greenville Grocers. Keep your energy up as well, because low energy cuts your earnings."
+         question: "How do you play Bloxd Skyblock?",
+         answer: "Gather some logs, craft a bridge and cross to the portal to reach the Hub. After that, follow the quests, level your skills and go exploring in Manor Farm, Cragrock Mines and the Dungeons."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/215.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/215.js#L21-L22)

```diff
-         question: "Can I build my own house in Greenville?",
-         answer: "Yes! Pick one of the ready-made houses in the shop, or unlock an Empty Plot and build from scratch."
+         question: "What skills are in Bloxd Skyblock?",
+         answer: "Five of them: Foraging, Combat, Mining, Farming and Fishing. You level each one just by doing it, so breaking ores levels Mining and catching fish levels Fishing."
```
