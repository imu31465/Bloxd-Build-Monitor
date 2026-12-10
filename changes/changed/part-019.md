# Changed — Bundle Modifications Report (Part 019 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `19 / 76` (**276** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 40. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1502-L1556` → after: `L969-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L969-L972) · [Before (L1502-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1502-L1556)

```diff
-     function Ip(tt) {
-       let {
-         leaderboard: pt
-       } = tt;
-       const ht = function() {
-           const tt = (0, Gt.j)("lobbyManage"),
-             [pt, ht] = (0, Lt.useReducer)((tt => tt + 1), 0),
-             [Rt] = (0, Lt.useState)((() => new et.e(ht)));
-           return (0, Lt.useEffect)((() => {
-             const tt = Rt.nextDeadline();
-             if (null === tt) return;
-             const pt = setTimeout((() => {
-               Rt.expire(Date.now()), ht()
-             }), Math.max(0, tt - Date.now()));
-             return () => {
-               clearTimeout(pt)
- ... (39 more removed lines; see GitHub link above)
+     function ux(rr, Wr) {
+       const or = Wr.start + Wr.length,
+         mr = Yx(rr, Wr);
+       mr && rr.splice(or + mr === rr.length ? or : Wr.start, mr)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1570-L1648` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L975-L978) · [Before (L1570-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1570-L1648)

```diff
-     function Gt(tt) {
-       const pt = ++Ut;
-       return new Promise((ht => {
-         const Ut = pt => {
-             Gt(), clearTimeout(et), !1 === (null === pt || void 0 === pt ? void 0 : pt.ok) && (0, Lt.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: tt.type
-             }), ht(pt)
-           },
-           Gt = Rt.d.subscribe("lobbyManage", (tt => {
-             const ht = function(tt, pt) {
-               var ht;
-               return null !== (ht = null === tt || void 0 === tt ? void 0 : tt.results.find((tt => tt.requestId === pt))) && void 0 !== ht ? ht : null
-             }(tt, pt);
-             null !== ht && Ut(ht)
-           })),
- ... (63 more removed lines; see GitHub link above)
+     function Tx(rr, Wr) {
+       let or = Wr.start;
+       for (; or > 0 && qx(rr[or - 1], rr[or - 1 + Wr.length]);) or--;
+       return Wr.start - or
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1663-L1667` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L981-L985) · [Before (L1663-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1663-L1667)

```diff
-     function Rt(tt, pt, ht) {
-       const Lt = tt.filter((tt => tt.name !== pt)),
-         Rt = Lt.filter((tt => "none" === tt.role)).sort(((tt, pt) => pt.at - tt.at)),
-         At = Lt.filter((tt => "none" !== tt.role)).sort(((tt, pt) => ht.indexOf(tt.role) - ht.indexOf(pt.role) || pt.at - tt.at));
-       return [...tt.some((tt => tt.name === pt)) && null !== pt ? [pt] : [], ...[...Rt, ...At].map((tt => tt.name))]
+     function Yx(rr, Wr) {
+       const or = Wr.start + Wr.length;
+       let mr = or;
+       for (; rr.length > mr && qx(rr[mr], rr[mr - Wr.length]);) mr++;
+       return mr - or
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1671-L1677` → after: `L989-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L989-L992) · [Before (L1671-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1671-L1677)

```diff
-       const ht = tt.banned.map((tt => tt.name)),
-         Lt = new Set(ht);
-       return {
-         here: Rt(tt.here, pt, tt.roles.map((tt => tt.role))),
-         away: tt.away.filter((tt => !Lt.has(tt.name))).map((tt => tt.name)),
-         banned: ht
-       }
+       const or = Wr[0];
+       let mr = rr.length - (or ? Tx(rr, or) : 0);
+       for (const xr of Wr) mr -= Yx(rr, xr);
+       return mr
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1681-L1691` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L996-L999) · [Before (L1681-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1681-L1691)

```diff
-       const Lt = new Set([...tt.here, ...tt.away, ...tt.banned]),
-         Rt = At(pt, ht),
-         bt = pt => {
-           const ht = Rt[pt].filter((tt => !Lt.has(tt)));
-           for (const tt of ht) Lt.add(tt);
-           return [...tt[pt], ...ht]
-         };
-       return {
-         here: bt("here"),
-         away: bt("away"),
-         banned: bt("banned")
+       for (let mr = 0; rr.length > mr; mr++) {
+         const xr = rr[(Wr + mr) % rr.length],
+           Vr = rr[(or + mr) % rr.length];
+         if (xr !== Vr) return Vr > xr
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1694-L1704` → after: `L1003-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1003-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1003-L1088) · [Before (L1694-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1694-L1704)

```diff
- 
-     function Ut(tt, pt) {
-       const ht = tt.here.find((tt => tt.name === pt));
-       if (ht) return {
-         section: "here",
-         player: ht
-       };
-       const Lt = tt.banned.find((tt => tt.name === pt));
-       if (Lt) return {
-         section: "banned",
-         bannedAt: Lt.at
+     var ix = class {
+         match(rr) {
+           return this.isDOMException(rr) || this.isDOMError(rr)
+         }
+         coerce(rr, Wr) {
+           const or = Co(rr.stack);
+           return {
+             type: this.getType(rr),
+             value: this.getValue(rr),
+             stack: or ? rr.stack : void 0,
+             cause: rr.cause ? Wr.next(rr.cause) : void 0,
+             synthetic: !1
+           }
+         }
+         getType(rr) {
+           return this.isDOMError(rr) ? "DOMError" : "DOMException"
+ ... (70 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1706-L1711` → after: `L1090-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1090-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1090-L1109) · [Before (L1706-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1706-L1711)

```diff
-       const Rt = tt.away.find((tt => tt.name === pt));
-       return Rt ? {
-         section: "away",
-         player: Rt
-       } : {
-         section: "gone"
+     const rV = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var WV = class {
+       match(rr) {
+         return "string" == typeof rr
+       }
+       coerce(rr, Wr) {
+         var or;
+         const [mr, xr] = this.getInfos(rr);
+         return {
+           type: null != mr ? mr : "Error",
+           value: null != xr ? xr : rr,
+           stack: null === (or = Wr.syntheticException) || void 0 === or ? void 0 : or.stack,
+           synthetic: !0
+         }
+       }
+       getInfos(rr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1724-L1743` → after: `L1115-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1115-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1115-L1120) · [Before (L1724-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1724-L1743)

```diff
-       const pt = tt.can.roles.filter((pt => "none" !== pt || "none" !== tt.role));
-       return pt.some((pt => pt !== tt.role)) ? pt : []
-     }
- 
-     function kt(tt, pt) {
-       if ("banned" === tt.section) return {
-         ...Gt,
-         unban: !0
-       };
-       if ("gone" === tt.section) return Gt;
-       const {
-         player: ht
-       } = tt, Lt = "here" === tt.section, Rt = et(ht), At = Lt && pt && null !== ht.gamemode && ht.can.gamemode;
-       return {
-         gamemode: At,
-         roles: Rt,
- ... (4 more removed lines; see GitHub link above)
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const or = Object.keys(rr);
+       if (or.sort(), !or.length) return "[object has no keys]";
+       for (let mr = or.length; mr > 0; mr--) {
+         const rr = or.slice(0, mr).join(", ");
+         if (Wr >= rr.length) return mr === or.length ? rr : rr.length > Wr ? `${rr.slice(0,Wr)}...` : rr
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1746-L1781` → after: `L1124-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1124-L1126) · [Before (L1746-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1746-L1781)

```diff
- 
-     function mt(tt, pt) {
-       return tt.here.filter((tt => tt.name !== pt && "none" === tt.role && tt.can.kick)).length
-     }
-   },
-   40896: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => mt
-     });
-     var Lt = ht(64),
-       Rt = ht(1330),
-       At = ht.n(Rt),
-       bt = ht(2084),
-       Ut = ht(1762),
-       Gt = ht(1771),
-       et = ht(1679),
- ... (20 more removed lines; see GitHub link above)
+     var xV = class {
+         match(rr) {
+           return "object" == typeof rr && null !== rr
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1783-L1841` → after: `L1128-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1128-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1128-L1245) · [Before (L1783-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1783-L1841)

```diff
-       }), [ft]);
-       const ot = () => {
-         const tt = Ot.trim();
-         "" !== tt && "Enter" === ft && (Kt("Loading"), mt(tt).then((tt => {
-           Tt.current && ("error" in tt ? null === tt.error ? Kt("Enter") : (qt(tt.error), Kt("Error")) : Kt("Success"))
-         })))
-       };
-       return (0, kt.jsxs)("div", {
-         className: "PlayerNameField",
-         onKeyDown: tt => {
-           tt.target === Tt.current && "Escape" !== tt.key && tt.stopPropagation()
-         },
-         children: [(0, kt.jsxs)("div", {
-           className: At()("AddFriendBodyOverlay", `AddFriendBodyOverlay${ft}`),
-           children: ["Loading" === ft && (0, kt.jsx)(Gt.b, {}), "Success" === ft && (0, kt.jsx)(et.e, {
-             name: "check"
- ... (43 more removed lines; see GitHub link above)
+         coerce(rr, Wr) {
+           var or, mr;
+           const xr = this.getErrorPropertyFromObject(rr);
+           return xr ? Wr.apply(xr) : {
+             type: this.getType(rr),
+             value: this.getValue(rr),
+             stack: null !== (or = this.getStack(rr)) && void 0 !== or ? or : null === (mr = Wr.syntheticException) || void 0 === mr ? void 0 : mr.stack,
+             level: this.isSeverityLevel(rr.level) ? rr.level : "error",
+             synthetic: !0
+           }
+         }
+         getType(rr) {
+           if (Io(rr)) return rr.constructor.name;
+           const Wr = "name" in rr ? rr.name : void 0;
+           return Co(Wr) && !Ao(Wr) ? Wr : "Error"
+         }
+ ... (102 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1844-L1894` → after: `L1248-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1248-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1248-L1252) · [Before (L1844-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1844-L1894)

```diff
-       let {
-         visibility: pt,
-         onPick: ht
-       } = tt;
-       const {
-         t: Rt
-       } = (0, bt.A)(), mt = (0, Lt.useRef)([]);
-       return (0, Gt.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": Rt("worldSocial:whoCanJoin"),
-         children: kt.map(((tt, Lt) => {
-           const bt = tt === pt;
-           return (0, Gt.jsxs)("button", {
-             ref: tt => {
-               mt.current[Lt] = tt
- ... (35 more removed lines; see GitHub link above)
+       var Wr;
+       return rr ? {
+         enabled: null !== (Wr = rr.enabled) && void 0 !== Wr ? Wr : nV.enabled,
+         max_bytes: BV(rr.max_bytes, nV.max_bytes)
+       } : Lx({}, nV)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1896-L1904` → after: `L1254-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1254-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1254-L1327) · [Before (L1896-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1896-L1904)

```diff
-   },
-   40892: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Ut
-     });
-     var Lt = ht(1418),
-       Rt = ht(4855),
-       At = ht(6176),
-       bt = ht(1504);
+     var EV = class {
+       constructor(rr) {
+         this._entries = [], this._totalBytes = 0, this._config = SV(rr)
+       }
+       setConfig(rr) {
+         this._config = SV(rr), this._trimToMaxBytes()
+       }
+       add(rr) {
+         const Wr = function(rr) {
+           let Wr;
+           try {
+             Wr = Uo(rr)
+           } catch (rr) {
+             return
+           }
+           try {
+ ... (58 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1907-L1943` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1330) · [Before (L1907-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1907-L1943)

```diff
-       let {
-         Pm: pt,
-         children: ht,
-         ...Ut
-       } = tt;
-       const {
-         t: Gt
-       } = (0, Lt.A)();
-       return (0, bt.jsx)("div", {
-         className: "WhitelistTickRow",
-         onClick: () => {
-           pt.onChange(!pt.on)
-         },
-         children: (0, bt.jsx)(Rt.g, {
-           ...Ut,
-           opensProfileCard: !1,
- ... (21 more removed lines; see GitHub link above)
+       return "string" == typeof rr || rr
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1964-L1980` → after: `L1334-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1334-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1334-L1368) · [Before (L1964-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1964-L1980)

```diff
-       let {
-         worldCode: pt,
-         message: ht,
-         discordInvite: ft
-       } = tt;
-       const {
-         t: Kt
-       } = (0, Rt.A)(), {
-         isTouchScreen: it
-       } = (0, Ut.l)(["isTouchScreen"]), qt = bt.featureFlags.canUseInviteLinks, ot = (0, mt.h)(qt && null === ht), [It, Qt] = (0, et.h)(), Yt = (0, Lt.useRef)(null);
-       if (null !== ht) return (0, rt.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, rt.jsx)(Ot.e, {
-           name: "lock"
-         }), (0, rt.jsx)("span", {
-           children: ht
- ... (1 more removed lines; see GitHub link above)
+       return "string" == typeof rr ? rr : void 0
+     }
+     const DV = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
+       pV = "NativeGzipValidationError",
+       KV = rr => rr.length >= 2 && 31 === rr[0] && 139 === rr[1],
+       LV = (rr, Wr) => rr === Xo.GZipJS || Wr === Xo.GZipJS || "gzip" === Wr,
+       lV = rr => !(!rr || "object" != typeof rr) && "NotReadableError" === ("name" in rr ? String(rr.name) : "");
+     let QV;
+     const FV = rr => {
+         throw Sx(pV, `Native gzip produced invalid output: ${rr}`)
+       },
+       aV = (CV = uo((function*(rr, Wr) {
+         18 > rr.size && FV("too-short");
+         const or = new Uint8Array(yield rr.slice(0, 10).arrayBuffer());
+         KV(or) && 8 === or[2] || FV("invalid-header");
+         const mr = new DataView(yield rr.slice(rr.size - 8).arrayBuffer());
+ ... (19 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1982-L2028` → after: `L1370-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1370-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1370-L1396) · [Before (L1982-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1982-L2028)

```diff
-       const Bt = qt ? ot : pt,
-         Dt = it && qt && (0, et.e)();
-       return (0, rt.jsxs)("div", {
-         className: "WorldSocialLinkRow",
-         children: [!qt && (0, rt.jsx)("span", {
-           className: "WorldSocialCodeLabel",
-           children: Kt("worldSocial:worldCode")
-         }), (0, rt.jsx)("input", {
-           ref: Yt,
-           className: "WorldSocialLink",
-           readOnly: !0,
-           value: null !== Bt && void 0 !== Bt ? Bt : "",
-           "aria-label": Kt(qt ? "worldSocial:worldLink" : "worldSocial:worldCode"),
-           onFocus: tt => {
-             tt.currentTarget.select()
-           }
- ... (31 more removed lines; see GitHub link above)
+     var CV;
+ 
+     function AV() {
+       return AV = uo((function*(rr) {
+         let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           or = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const Wr = (new TextEncoder).encode(rr),
+             or = new globalThis.CompressionStream("gzip"),
+             xr = or.writable.getWriter(),
+             Vr = xr.write(Wr).then((() => xr.close())).catch((mr = uo((function*(rr) {
+               try {
+                 yield xr.abort(rr)
+               } catch (rr) {}
+               throw rr
+             })), function(rr) {
+ ... (11 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2047-L2056` → after: `L1400-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1400-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1400-L1412) · [Before (L2047-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2047-L2056)

```diff
-       var ht;
-       return {
-         isError: !1,
-         name: tt,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== pt && void 0 !== pt ? pt : {},
-         nameColour: null !== (ht = null === pt || void 0 === pt ? void 0 : pt.nameColour) && void 0 !== ht ? ht : Lt.e,
-         location: {
-           status: "offline"
-         }
+       if (null == rr) return {};
+       var or, mr, xr = function(rr, Wr) {
+         if (null == rr) return {};
+         var or = {};
+         for (var mr in rr)
+           if ({}.hasOwnProperty.call(rr, mr)) {
+             if (Wr.includes(mr)) continue;
+             or[mr] = rr[mr]
+           } return or
+       }(rr, Wr);
+       if (Object.getOwnPropertySymbols) {
+         var Vr = Object.getOwnPropertySymbols(rr);
+         for (mr = 0; Vr.length > mr; mr++) Wr.includes(or = Vr[mr]) || {}.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2061-L2103` → after: `L1443-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1443-L1445) · [Before (L2061-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2061-L2103)

```diff
-       let {
-         player: pt,
-         isFriend: ht = !1,
-         status: Lt,
-         showLocation: Gt = void 0 === Lt,
-         Pm: mt,
-         onSendFriendRequest: Tt,
-         actions: Ot,
-         zIndex: rt
-       } = tt;
-       const {
-         t: ft
-       } = (0, Rt.A)();
-       let Kt = Lt;
-       null !== mt && void 0 !== mt && mt.on && (Kt = (0, kt.jsxs)(kt.Fragment, {
-         children: [null !== Lt && void 0 !== Lt ? Lt : (0, kt.jsx)(Ut.b, {
- ... (27 more removed lines; see GitHub link above)
+       return function(rr) {
+         return tV.test(rr)
+       }(rr) || HV.test(rr) || uV.test(rr)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2107-L2114` → after: `L1449-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1449-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1449-L1504) · [Before (L2107-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2107-L2114)

```diff
-       let {
-         row: pt,
-         Pm: ht,
-         canInvite: Lt,
-         invited: At,
-         onInvite: bt,
-         zIndex: Ut
-       } = tt;
+       return rr.split("&", 129).length > 128
+     }
+ 
+     function xZ(rr, Wr, or) {
+       return oZ(rr) || Wr.includes(";") && function(rr) {
+         return rr.split(";").some((rr => oZ(rr.split("=", 1)[0])))
+       }(Wr) ? wV : vV.test(Wr) ? or ? XZ(Wr, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : wV : Wr
+     }
+ 
+     function VZ(rr, Wr) {
+       const or = new URLSearchParams;
+       let mr = !1,
+         xr = !1;
+ ... (40 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2116-L2132` → after: `L1506-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1506-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1506-L1585) · [Before (L2116-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2116-L2132)

```diff
-         t: et
-       } = (0, Rt.A)(), mt = "online" === pt.place ? Gt.e : Gt.h;
-       return (0, kt.jsx)(Tt, {
-         player: pt.friend,
-         isFriend: !0,
-         status: "here" === pt.place ? et("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
-         Pm: ht,
-         zIndex: Ut,
-         actions: Lt && (0, kt.jsx)(mt, {
-           className: "WorldSocialInvite SmallTextLight",
-           disabled: At,
-           onClick: bt,
-           ariaLabel: `${et("worldSocial:invite")} ${pt.friend.name}`,
-           children: et(At ? "worldSocial:invited" : "worldSocial:invite")
-         })
- ... (1 more removed lines; see GitHub link above)
+         address: mr,
+         suffix: xr
+       } = Wr.stripPunctuation ? function(rr) {
+         let Wr = rr.length;
+         for (; Wr > 0 && ".,;:!?)]}'".includes(rr[Wr - 1]);) Wr--;
+         return {
+           address: rr.slice(0, Wr),
+           suffix: rr.slice(Wr)
+         }
+       }(rr) : {
+         address: rr,
+         suffix: ""
+       };
+       let Vr;
+       try {
+         Vr = new URL(mr)
+ ... (64 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2146-L2153` → after: `L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1589) · [Before (L2146-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2146-L2153)

```diff
-       const pt = {
-         lobbyName: tt,
-         answer: null,
-         response: Rt.c.getSocialSettings(tt)
-       };
-       return pt.response.then((tt => {
-         pt.answer = tt
-       })), pt
+       return rr.replace(GV, wV)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2158` → after: `L1593-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1593-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1593-L1600) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2158)

```diff
-       Ut.set(tt.lobbyName, tt)
+       let Wr = 0,
+         or = !1;
+       for (let mr = rr.length - 1; mr >= 0; mr--) {
+         let xr = rr.charCodeAt(mr) - 48;
+         if (0 > xr || xr > 9) return !1;
+         or && (xr *= 2, xr > 9 && (xr -= 9)), Wr += xr, or = !or
+       }
+       return Wr % 10 == 0
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2162-L2221` → after: `L1604-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1604-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1604-L1617) · [Before (L2162-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2162-L2221)

```diff
-       const [pt] = (0, Lt.useState)((() => function(tt) {
-         var pt;
-         const ht = null !== (pt = Ut.get(tt)) && void 0 !== pt ? pt : null;
-         return null !== ht && void 0 !== ht && ht.answer && "error" in ht.answer ? null : ht
-       }(tt))), [ht, bt] = (0, Lt.useState)((() => null !== pt && void 0 !== pt && pt.answer && "settings" in pt.answer ? pt.answer.settings : null)), [Gt, et] = (0, Lt.useState)(!0), [kt, mt] = (0, Lt.useState)(null !== ht), Tt = (0, Lt.useRef)(ht);
-       Tt.current = ht;
-       const Ot = (0, Lt.useRef)(0),
-         rt = (0, Lt.useRef)(0),
-         ft = (0, Lt.useRef)(!1),
-         Kt = (0, Lt.useRef)(!0),
-         it = (0, Lt.useCallback)((async pt => {
-           const ht = ++Ot.current,
-             Lt = await (null !== pt && void 0 !== pt ? pt : Rt.c.getSocialSettings(tt));
-           Kt.current && ht === Ot.current && (mt(!0), et(!1), "error" in Lt || bt(Lt.settings))
-         }), [tt]),
-         qt = (0, Lt.useCallback)((() => {
- ... (44 more removed lines; see GitHub link above)
+       const Wr = [];
+       for (let Vr = jV.exec(rr); null !== Vr; Vr = jV.exec(rr)) Wr.push({
+         digits: Vr[0],
+         start: Vr.index,
+         end: Vr.index + Vr[0].length
+       });
+       let or = "",
+         mr = 0,
+         xr = 0;
+       for (; Wr.length > xr;) {
+         let Vr = "",
+           Zr = -1;
+         for (let rr = xr; Wr.length > rr && (Vr += Wr[rr].digits, 19 >= Vr.length); rr++) Vr.length >= 13 && SZ(Vr) && (Zr = rr);
+         0 > Zr ? xr++ : (or += rr.slice(mr, Wr[xr].start) + wV, mr = Wr[Zr].end, xr = Zr + 1)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2224-L2225` → after: `L1621-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1621-L1622) · [Before (L2224-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2224-L2225)

```diff
-   },
-   40870: (tt, pt, ht) => {
+     const BZ = {}.propertyIsEnumerable;
+ 
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2227-L2230` → after: `L1624-L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1624-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1624-L1631) · [Before (L2227-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2227-L2230)

```diff
-       const ht = pt.toLowerCase();
-       for (const Lt of tt)
-         if (Lt.toLowerCase() === ht) return !0;
-       return !1
+       try {
+         return DZ(rr, Wr, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (rr) {
+         return []
+       }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2233` → after: `L1634-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1634-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1634-L1719) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2233)

```diff
-     function Rt(tt, pt, ht) {
+     function UZ(rr, Wr, or, mr) {
+       if (0 >= or.remainingNodes) return {
+         stringValue: xx
+       };
+       if (or.remainingNodes--, ho(rr)) return {
+         boolValue: rr
+       };
+       if ("bigint" == typeof rr) return function(rr, Wr) {
+         const or = rr.toString(),
+           mr = BigInt("9223372036854775808");
+         return rr >= mr || -mr > rr ? (null == Wr || Wr.debug(`Attribute ${or} is outside the int64 range; encoding it as a string`), {
+           stringValue: or
+         }) : {
+           intValue: or
+         }
+       }(rr, Wr);
+ ... (70 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2235-L2247` → after: `L1721-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1721-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1721-L1764) · [Before (L2235-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2235-L2247)

```diff
-         At = [],
-         bt = [];
-       for (const Ut of tt) !Ut.isError && Ut.name && ("inGame" === Ut.location.status && Ut.location.inLobbyName === pt || Lt(ht, Ut.name) ? At.push({
-         friend: Ut,
-         place: "here"
-       }) : "offline" === Ut.location.status ? bt.push({
-         friend: Ut,
-         place: "offline"
-       }) : Rt.push({
-         friend: Ut,
-         place: "online"
-       }));
-       return [...Rt, ...At, ...bt]
+         Vr = Math.min(rr.length, 1e3);
+       let Zr = 0;
+       for (; Vr > Zr && or.remainingNodes > 0; Zr++) try {
+         const Vr = Zr in rr ? rr[Zr] : void 0;
+         if (wo(Vr)) continue;
+         xr.push(UZ(Vr, Wr, or, mr))
+       } catch (rr) {
+         xr.push({
+           stringValue: Vx
+         })
+       }
+       return rr.length > Zr && xr.push({
+         stringValue: xx
+       }), xr
+     }
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2251-L2254` → after: `L1768-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1768-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1768-L1777) · [Before (L2251-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2251-L2254)

```diff
-       const Rt = [],
-         At = tt.flatMap((tt => "here" === tt.place ? [tt.friend.name] : []));
-       for (const bt of [...At, ...pt]) Lt(Rt, bt) || Lt(ht, bt) || Rt.push(bt);
-       return Rt
+       return Lx(Lx(Lx(Lx({}, dx({}, rr.resourceAttributes)), {}, {
+         "service.name": rr.serviceName || "unknown_service"
+       }, rr.environment && {
+         "deployment.environment": rr.environment
+       }), rr.serviceVersion && {
+         "service.version": rr.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": Wr,
+         "telemetry.sdk.version": or
+       })
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2258` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1782-L1785) · [Before (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2258)

```diff
-       return null === tt || void 0 === tt || !tt.canManage || Lt(tt.whitelist, pt) ? "none" : "whitelist" === tt.visibility ? "required" : "quiet"
+       const or = dx({}, rr),
+         mr = {};
+       for (const xr of KZ)({}).hasOwnProperty.call(or, xr) && (mr[xr] = or[xr], delete or[xr]);
+       return [...NZ(or, Wr), ...NZ(mr, Wr)]
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2262-L2266` → after: `L1830-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1830-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1830-L1834) · [Before (L2262-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2262-L2266)

```diff
-       if (null === tt) return !0;
-       const {
-         visibility: pt
-       } = tt;
-       return "public" === pt || "unlisted" === pt || "whitelist" === pt && tt.canManage
+       try {
+         return Zx(String(rr))
+       } catch (rr) {
+         return Vx
+       }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2269` → after: `L1837-L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1837-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1837-L1850) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2269)

```diff
-     function Gt(tt, pt, ht) {
+     function CZ(rr, Wr, or, mr) {
+       const xr = rr.level || "info",
+         {
+           text: Vr,
+           number: Zr
+         } = QZ[xr] || FZ,
+         dr = function() {
+           let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(rr) + "000000"
+         }(Oo(mr) ? mr : void 0),
+         Rr = {};
+       Wr.distinctId && (Rr.posthogDistinctId = Wr.distinctId), Wr.sessionId && (Rr.sessionId = Wr.sessionId), Wr.windowId && (Rr["window.id"] = Wr.windowId), wo(Wr.sessionStartTimestamp) || (Rr.sessionStartTimestamp = String(Wr.sessionStartTimestamp)), wo(Wr.lastActivityTimestamp … [truncated]
+       const gr = Lx({}, Rr),
+         Xr = rr.attributes;
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2271-L2274` → after: `L1852-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1852-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1852-L1870) · [Before (L2271-L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2271-L2274)

```diff
-         const ht = pt.filter((pt => !Lt(tt.whitelist, pt)));
-         return {
-           ...tt,
-           whitelist: [...tt.whitelist, ...ht]
+         let rr = [];
+         try {
+           rr = Object.keys(Xr)
+         } catch (Wr) {
+           rr = []
+         }
+         for (const or of rr) {
+           let rr;
+           try {
+             rr = Xr[or]
+           } catch (Wr) {
+             rr = Vx
+           }
+           Object.defineProperty(gr, or, {
+             value: rr,
+             enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2278-L2279` → after: `L1892-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1892-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1892-L1903) · [Before (L2278-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2278-L2279)

```diff
-         ...tt,
-         whitelist: tt.whitelist.filter((tt => !Lt(pt, tt)))
+         resourceLogs: [{
+           resource: {
+             attributes: LZ(Wr)
+           },
+           scopeLogs: [{
+             scope: {
+               name: or,
+               version: mr
+             },
+             logRecords: rr
+           }]
+         }]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2283-L2286` → after: `L1926-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1926-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1926-L1927) · [Before (L2283-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2283-L2286)

```diff
-     function et(tt, pt) {
-       const ht = [];
-       for (let Lt = 0; Lt < tt.length; Lt += pt) ht.push(tt.slice(Lt, Lt + pt));
-       return ht
+     function OZ() {
+       return .75 + .5 * Math.random()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2305-L2312` → after: `L1930-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1930-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L1930-L2130) · [Before (L2305-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2305-L2312)

```diff
-     function At() {
-       const tt = (0, Rt.j)("lobbyLeaderboardInfo");
-       return (0, Lt.useMemo)((() => function(tt) {
-         if (null === tt) return null;
-         const pt = Object.entries(tt),
-           ht = pt.filter((tt => {
-             let [, pt] = tt;
-             return void 0 !== pt
+     function kZ(rr, Wr, or, mr) {
+       const xr = Math.min(Math.max(0, Wr - 1), 6),
+         Vr = rr * Math.pow(2, xr);
+       return Math.round((void 0 === mr ? Vr : Math.min(Vr, Math.max(mr, rr))) * or)
+     }
+     var hZ = class {
+       constructor(rr, Wr, or, mr, xr) {
+         let Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           Zr = arguments.length > 6 ? arguments[6] : void 0;
+         var dr;
+         this._instance = rr, this._config = Wr, this._logger = or, this._getContext = mr, this._onReady = xr, this._waitForStoragePersist = Vr, this._scopeName = Zr, this._flushTimer = new wZ((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+       }
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(go.LogsQueue, [])
+       }
+       reset() {
+ ... (185 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2314-L2318` → after: `L2132-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2132-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L2132-L2445) · [Before (L2314-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L2314-L2318)

```diff
-         if (ht.length === pt.length) return tt;
-         const Lt = Object.fromEntries(ht),
-           Rt = Object.keys(tt).filter((tt => !Object.hasOwn(Lt, tt)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Rt.join(", ")}`), Lt
-       }(tt)), [tt])
+         return this._flushPromise = or, or
+       }
+       drainWindow() {
+         if (0 === this._series.size) return null;
+         const rr = this._series;
+         return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(rr)
+       }
+       reset() {
+         this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Se … [truncated]
+       }
+       _capture(rr) {
+         if (this._instance.isDisabled || this._instance.optedOut) return;
+         const Wr = this._runBeforeSend(rr);
+         if (null === Wr) return;
+         if (!Wr.name || "string" != typeof Wr.name) return void this._logger.warn("Dropping metric with empty name");
+         if ("number" != typeof Wr.value || !Number.isFinite(Wr.value)) return void this._logger.warn(`Dropping metric '${Wr.name}': value must be a finite number`);
+ ... (298 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   44663: (tt, pt, ht) => {
+   41098: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/296.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/296.js#L6)

```diff
-       default: () => ct
+       getBlockFaces: () => Sr,
+       getIngameIconUrl: () => Nr,
+       getItemIconUrl: () => Br,
+       getItemTextureUrl: () => Er,
+       getParticleTextureUrl: () => Ur
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L81` → after: `L12-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L12-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/296.js#L12-L37) · [Before (L8-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/296.js#L8-L81)

```diff
-     ht(8822);
-     var Lt = ht(64),
-       Rt = ht(44670),
-       At = ht(44918),
-       bt = ht(45033),
-       Ut = ht(45076),
-       Gt = ht(45088),
-       et = ht(41327),
-       kt = ht(41223),
-       mt = ht(45238),
-       Tt = ht(45300),
-       Ot = (ht(45324), ht(417)),
-       rt = ht(864),
-       ft = ht(1418),
-       Kt = ht(22),
-       it = ht(5143),
- ... (58 more removed lines; see GitHub link above)
+     var mr = or(11931),
+       xr = or(41100),
+       Vr = or(11841),
+       Zr = or(5513);
+     const dr = new Set,
+       Rr = new Set;
+     let gr = null;
+ 
+     function Xr(rr) {
+       dr.has(rr) || (dr.add(rr), Rr.add(rr), gr ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${Rr.size} names`, [...Rr]), Rr.clear(), gr = null
+       }), 1e3))
+     }
+ 
+     function nr(rr, Wr) {
+       try {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L83-L249` → after: `L39-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L39-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/296.js#L39-L178) · [Before (L83-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/296.js#L83-L249)

```diff
-         t: ct
-       } = (0, ft.A)(), {
-         clientEscMenuOptions: bp
-       } = (0, Kt.l)(["clientEscMenuOptions"]), ep = (0, Lt.useRef)(null), kp = (0, Lt.useRef)(null), mp = (0, Lt.useRef)(null), Tp = (0, it.e)(ep), [Op, rp] = (0, Lt.useState)(!1), [fp, Kp] = (0, Lt.useState)(!1), [ip, qp] = (0, Lt.useState)(!0), op = (0, Lt.useRef)(!1), [Ip, Qp] … [truncated]
-       sp[0] === Xp[0] && sp[1] === Xp[1] && sp[2] === Xp[2] || (dp(Xp), null !== jp && lp({
-         ...jp,
-         position: Up(jp.position, Up(sp, Gp(Xp, -1)))
-       }));
-       const Wp = (0, Lt.useMemo)((() => function(tt) {
-           return [tt.max[0] - tt.min[0] + 1, tt.max[1] - tt.min[1] + 1, tt.max[2] - tt.min[2] + 1]
-         }(nt)), [nt]),
-         Pp = (0, Lt.useMemo)((() => function(tt, pt) {
-           const ht = [],
-             Lt = [];
-           for (const [Rt, At] of Object.entries(tt.frequencies)) {
-             const tt = Number(Rt);
- ... (151 more removed lines; see GitHub link above)
+         textureInfo: dr,
+         texturePerSide: Rr
+       } = Vr, gr = rr => {
+         return "string" === typeof(Wr = Rr && Array.isArray(dr) ? dr[Rr[rr]] : dr) ? nr(Wr, Zr.h.BLOCK) : Wr && "object" === typeof Wr && "animTextures" in Wr ? nr((0, mr.l)(Wr), Zr.h.BLOCK) : null;
+         var Wr
+       }, Xr = gr(2);
+       return Xr ? {
+         top: Xr,
+         left: null !== (Wr = gr(4)) && void 0 !== Wr ? Wr : Xr,
+         right: null !== (or = gr(0)) && void 0 !== or ? or : Xr
+       } : null
+     }
+ 
+     function Er(rr) {
+       var Wr;
+       const or = xr.n[rr];
+ ... (124 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L251-L255` → after: `L180-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L180-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/296.js#L180-L195) · [Before (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/296.js#L251-L255)

```diff
-         return mp.current = pt, pt.engine.runRenderLoop((() => {
-           const tt = pt.camera;
-           tt.fov !== pt.targetFieldOfView && (tt.fov += (pt.targetFieldOfView - tt.fov) * (tt.fov > pt.targetFieldOfView ? .3 : .2), Math.abs(pt.targetFieldOfView - tt.fov) < 5e-4 && (tt.fov = pt.targetFieldOfView), pt.needsRender = !0), pt.needsRender && (pt.bK.render(), pt.need … [truncated]
-         })), () => {
-           mp.current = null, pt.engine.dispose()
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L257-L280` → after: `L197-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/296.js#L197-L206) · [Before (L257-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/296.js#L257-L280)

```diff
-       }), []), (0, Lt.useEffect)((() => {
-         const tt = kp.current;
-         if (!tt) return;
-         const pt = () => {
-             op.current = !1, Kp(document.pointerLockElement === tt)
-           },
-           ht = () => {
-             op.current && (op.current = !1, qp(!1))
-           },
-           Lt = pt => {
-             const ht = !yp.current.canLock && document.activeElement === tt && 0 !== (1 & pt.buttons);
-             if (document.pointerLockElement !== tt && !ht) return;
-             const Lt = yp.current.mouseSensitivity * Bt.d;
-             lp((tt => function(tt, pt, ht) {
-               const Lt = 2 * Math.PI;
-               return {
- ... (8 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:gold-moonstone-gold": {
+         name: "Midas Moon",
+         lore: "Mobs it fells seem to rattle with coins.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .92,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2,
+           bossBane: .6
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L282-L609` → after: `L208-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L208-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/296.js#L208-L235) · [Before (L282-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/296.js#L282-L609)

```diff
-       }), []), (0, Lt.useEffect)((() => {
-         const tt = mp.current;
-         null !== tt && 0 !== Tp.width && 0 !== Tp.height && (tt.engine.resize(), tt.needsRender = !0)
-       }), [Tp.width, Tp.height]), (0, Lt.useEffect)((() => {
-         const tt = mp.current;
-         null !== tt && (tt.targetFieldOfView = gp * (Bp ? Ct : 1))
-       }), [gp, Bp]), (0, Lt.useEffect)((() => {
-         const tt = mp.current;
-         null !== tt && function(tt, pt, ht, Lt) {
-           const Rt = [],
-             At = [],
-             bt = [],
-             Ut = [];
-           for (let Gt = 0; Gt < pt.count; Gt++) {
-             const tt = pt.values[Gt],
-               et = (0, It.u)(tt, ht, Lt);
- ... (312 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:iron-iron-iron": {
+         name: "Old Faithful",
+         lore: "It has never let anyone down. It never will.",
+         damageMultiplier: 1.15,
+         cooldownMultiplier: .94,
+         ability: "warcry"
+       },
+       "skyblock:forged:iron-wood-wood": {
+         name: "Militia Blade",
+         lore: "Handed out at the outpost gate when the rift first opened.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       },
+       "skyblock:forged:stone-stone-stone": {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L7)

```diff
-   45770: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Gt,
-       e: () => Ut
+   41148: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       playDocsSound: () => Rr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L9-L506` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L11) · [Before (L9-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/297.js#L9-L506)

```diff
-     var Lt = ht(4137),
-       Rt = ht(1418),
-       At = ht(40239),
-       bt = ht(1504);
- 
-     function Ut(tt) {
-       return `AchievementDifficulty-${tt}`
-     }
- 
-     function Gt(tt) {
-       let {
-         difficulty: pt,
-         labelShown: ht = !0
-       } = tt;
-       const {
-         t: Gt
- ... (482 more removed lines; see GitHub link above)
+     var mr = or(7071),
+       xr = or(40094),
+       Vr = or(1343),
+       Zr = or(40100);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L509-L519` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/297.js#L14-L26) · [Before (L509-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/297.js#L509-L519)

```diff
-     function mt(tt) {
-       let pt = kt.get(tt);
-       if (!pt) {
-         pt = new Map;
-         for (const ht of (0, Rt.$)(tt)) ht.ids.forEach(((tt, Lt) => {
-           pt.set(tt, {
-             index: Lt + 1,
-             count: ht.ids.length
-           })
-         }));
-         kt.set(tt, pt)
+     function Rr(rr, Wr, or, Rr, gr) {
+       let Xr, nr = 0;
+       if (Wr) Xr = new mr.Howl({
+         src: [`${Vr.clientSideServerUrls.staticUrl}/sounds/music/${rr}.mp3`],
+         html5: !0,
+         volume: or
+       });
+       else {
+         const Wr = (0, xr.u)(rr);
+         nr = Wr.ms / 1e3, Xr = dr.get(rr), Xr || (Xr = new mr.Howl({
+           src: [...Wr.src],
+           volume: 1
+         }), dr.set(rr, Xr))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L521-L589` → after: `L28-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L28-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/297.js#L28-L71) · [Before (L521-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/297.js#L521-L589)

```diff
-       return pt
-     }
- 
-     function Tt(tt, pt) {
-       var ht;
-       const Lt = null === (ht = pt.progress) || void 0 === ht ? void 0 : ht.counter;
-       return tt.scope === Rt.db && void 0 !== Lt && Rt.z.includes(Lt)
-     }
- 
-     function Ot(tt, pt, ht) {
-       var Ut, Gt, et, kt;
-       const Ot = pt.achievements[ht],
-         rt = (0, At.i)(pt.scope, ht),
-         ft = Object.hasOwn(tt.unlocks, rt) ? tt.unlocks[rt] : null,
-         Kt = null !== ft && !Object.hasOwn(tt.claims, rt),
-         it = null !== (Ut = null === (Gt = Ot.progress) || void 0 === Gt ? void 0 : Gt.target) && void 0 !== Ut ? Ut : 0,
- ... (53 more removed lines; see GitHub link above)
+       const Sr = Wr ? Xr.play() : Xr.play(Zr.e);
+       Xr.volume(or, Sr), Rr > 0 && Xr.seek(Rr, Sr);
+       const Er = () => {
+         const rr = Xr.duration();
+         return Wr || rr > 0 ? rr : nr
+       };
+       let Br = !1;
+       const Nr = rr => {
+           Br || (Br = !0, Xr.off("play", Ur, Sr), Xr.off("end", zr, Sr), Xr.off("loaderror", pr), Xr.off("playerror", Dr, Sr), Wr && Xr.unload(), gr.onEnd(rr))
+         },
+         Ur = () => {
+           gr.onPlay(Er())
+         },
+         zr = () => {
+           Nr(!1)
+         },
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L593-L699` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/297.js#L75) · [Before (L593-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/297.js#L593-L699)

```diff
- 
-     function ft(tt, pt) {
-       var ht, Rt, At;
-       return null !== (ht = (0, Lt.b)(null !== (Rt = null === (At = tt.otherPlayer) || void 0 === At ? void 0 : At.secrets) && void 0 !== Rt ? Rt : {}, pt)) && void 0 !== ht ? ht : 0
-     }
- 
-     function Kt(tt) {
-       const pt = new Map;
-       for (const {
-           definition: Lt
-         }
-         of tt) {
-         var ht;
-         if (Lt.hint) pt.set(Lt.hint, (null !== (ht = pt.get(Lt.hint)) && void 0 !== ht ? ht : 0) + 1)
-       }
-       return [...pt]
- ... (91 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L7` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L5-L25) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L7)

```diff
-   41063: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Qt,
-       e: () => It
+   43200: rr => {
+     rr.exports = function(rr) {
+       return null != rr && null != rr.constructor && "function" === typeof rr.constructor.isBuffer && rr.constructor.isBuffer(rr)
+     }
+   },
+   43181: (rr, Wr, or) => {
+     var mr = or(43189),
+       xr = or(43191),
+       Vr = or(43200);
+     or.g.__TYPEDARRAY_POOL || (or.g.__TYPEDARRAY_POOL = {
+       UINT8: xr([32, 0]),
+       UINT16: xr([32, 0]),
+       UINT32: xr([32, 0]),
+       INT8: xr([32, 0]),
+       INT16: xr([32, 0]),
+       INT32: xr([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L9-L31` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L27-L31) · [Before (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L9-L31)

```diff
-     var Lt = ht(3705),
-       Rt = ht(1760),
-       At = ht(64),
-       bt = ht(8831),
-       Ut = ht(3667),
-       Gt = ht(1516),
-       et = ht(2391),
-       kt = ht(2353),
-       mt = ht(1762),
-       Tt = ht(1418),
-       Ot = ht(41068),
-       rt = ht(1330),
-       ft = ht.n(rt),
-       Kt = ht(1605),
-       it = ht(1679),
-       qt = ht(1490),
- ... (7 more removed lines; see GitHub link above)
+     var Zr = "undefined" !== typeof Uint8ClampedArray,
+       dr = or.g.__TYPEDARRAY_POOL;
+     dr.UINT8C || (dr.UINT8C = xr([32, 0])), dr.BUFFER || (dr.BUFFER = xr([32, 0]));
+     var Rr = dr.DATA,
+       gr = dr.BUFFER;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L33-L35` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L33-L37) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L33-L35)

```diff
-       function Pt() {
-         const tt = null !== rt && void 0 !== rt ? rt : "Rested Speed";
-         et.gameBridge.send("wakeUp", jt ? tt : null), ut.current = null, ht(!1), Qt(null), Dt(1), Ct(!1), lt(!1)
+     function Xr(rr) {
+       if (rr) {
+         var Wr = rr.length || rr.byteLength,
+           or = mr.log2(Wr);
+         Rr[or].push(rr)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L38-L193` → after: `L41-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L41-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L41-L93) · [Before (L38-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L38-L193)

```diff
-       function gt() {
-         return !Mt && (Pt(), !0)
-       }
-       return (0, Rt.e)("PlayerPhysicsTypeUpdate", (tt => {
-         tt !== ut.current && (ut.current = tt, tt === bt.o.SLEEPING ? (dt.current || (Xt.current = et.gameBridge.lookup("cameraZoom", null), dt.current = !0), st.current = !0, et.gameBridge.send("setCameraZoom", 3), ht(!0), Dt(function() {
-           for (const tt of et.gameBridge.lookup("blocksStandingOn", null)) {
-             if (Ot.e.leafBeds.includes(tt)) return console.log(`Found leaf bed: ${tt}`), 1;
-             if (Ot.e.woolBeds.includes(tt)) return console.log(`Found woold bed: ${tt}`), 2;
-             if (Ot.e.strongBeds.includes(tt)) return console.log(`Found strong bed ${tt}`), 3
-           }
-           return 1
-         }())) : (dt.current = !1, ht(!1), Qt(null), Dt(1)))
-       })), (0, At.useEffect)((() => () => {
-         (0, Gt.u)(It)
-       }), []), (0, At.useEffect)((() => {
-         pt ? (0, Gt.x)(It) : ((0, Gt.u)(It), st.current && (et.gameBridge.send("setCameraZoom", Xt.current), st.current = !1))
- ... (140 more removed lines; see GitHub link above)
+     function nr(rr) {
+       rr = mr.nextPow2(rr);
+       var Wr = mr.log2(rr),
+         or = Rr[Wr];
+       return or.length > 0 ? or.pop() : new ArrayBuffer(rr)
+     }
+ 
+     function Sr(rr) {
+       return new Uint8Array(nr(rr), 0, rr)
+     }
+ 
+     function Er(rr) {
+       return new Uint16Array(nr(2 * rr), 0, rr)
+     }
+ 
+     function Br(rr) {
+ ... (37 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L195-L196` → after: `L95-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L95-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L95-L128) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L195-L196)

```diff
-       reset() {
-         this.lostAtMs = null
+     }, Wr.freeUint8 = Wr.freeUint16 = Wr.freeUint32 = Wr.freeInt8 = Wr.freeInt16 = Wr.freeInt32 = Wr.freeFloat32 = Wr.freeFloat = Wr.freeFloat64 = Wr.freeDouble = Wr.freeUint8Clamped = Wr.freeDataView = function(rr) {
+       Xr(rr.buffer)
+     }, Wr.freeArrayBuffer = Xr, Wr.freeBuffer = function(rr) {
+       gr[mr.log2(rr.length)].push(rr)
+     }, Wr.malloc = function(rr, Wr) {
+       if (void 0 === Wr || "arraybuffer" === Wr) return nr(rr);
+       switch (Wr) {
+         case "uint8":
+           return Sr(rr);
+         case "uint16":
+           return Er(rr);
+         case "uint32":
+           return Br(rr);
+         case "int8":
+           return Nr(rr);
+         case "int16":
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L199-L205` → after: `L134-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L134-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L134-L172) · [Before (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L199-L205)

```diff
-     class jt {
-       constructor(tt, pt) {
-         this.press = tt, this.release = pt, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(tt, pt, ht, Lt) {
-         if (tt && null === this.downAtMs) return this.downAtMs = ht, this.latched = Lt, void(this.token = this.press(Lt));
-         null !== this.downAtMs && (this.latched ? tt && this.end() : !pt && ht - this.downAtMs >= 40 && this.end())
+   },
+   43189: (rr, Wr) => {
+     function or(rr) {
+       var Wr = 32;
+       return (rr &= -rr) && Wr--, 65535 & rr && (Wr -= 16), 16711935 & rr && (Wr -= 8), 252645135 & rr && (Wr -= 4), 858993459 & rr && (Wr -= 2), 1431655765 & rr && (Wr -= 1), Wr
+     }
+     Wr.INT_BITS = 32, Wr.INT_MAX = 2147483647, Wr.INT_MIN = -1 << 31, Wr.sign = function(rr) {
+       return (rr > 0) - (rr < 0)
+     }, Wr.abs = function(rr) {
+       var Wr = rr >> 31;
+       return (rr ^ Wr) - Wr
+     }, Wr.min = function(rr, Wr) {
+       return Wr ^ (rr ^ Wr) & -(rr < Wr)
+     }, Wr.max = function(rr, Wr) {
+       return rr ^ (rr ^ Wr) & -(rr < Wr)
+     }, Wr.isPow2 = function(rr) {
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L207-L208` → after: `L174-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L174-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L174-L201) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L207-L208)

```diff
-       isLatched() {
-         return null !== this.downAtMs && this.latched
+     }(mr), Wr.reverse = function(rr) {
+       return mr[255 & rr] << 24 | mr[rr >>> 8 & 255] << 16 | mr[rr >>> 16 & 255] << 8 | mr[rr >>> 24 & 255]
+     }, Wr.interleave2 = function(rr, Wr) {
+       return (rr = 1431655765 & ((rr = 858993459 & ((rr = 252645135 & ((rr = 16711935 & ((rr &= 65535) | rr << 8)) | rr << 4)) | rr << 2)) | rr << 1)) | (Wr = 1431655765 & ((Wr = 858993459 & ((Wr = 252645135 & ((Wr = 16711935 & ((Wr &= 65535) | Wr << 8)) | Wr << 4)) | Wr << 2)) | … [truncated]
+     }, Wr.deinterleave2 = function(rr, Wr) {
+       return (rr = 65535 & ((rr = 16711935 & ((rr = 252645135 & ((rr = 858993459 & ((rr = rr >>> Wr & 1431655765) | rr >>> 1)) | rr >>> 2)) | rr >>> 4)) | rr >>> 16)) << 16 >> 16
+     }, Wr.interleave3 = function(rr, Wr, or) {
+       return rr = 1227133513 & ((rr = 3272356035 & ((rr = 251719695 & ((rr = 4278190335 & ((rr &= 1023) | rr << 16)) | rr << 8)) | rr << 4)) | rr << 2), (rr |= (Wr = 1227133513 & ((Wr = 3272356035 & ((Wr = 251719695 & ((Wr = 4278190335 & ((Wr &= 1023) | Wr << 16)) | Wr << 8)) | W … [truncated]
+     }, Wr.deinterleave3 = function(rr, Wr) {
+       return (rr = 1023 & ((rr = 4278190335 & ((rr = 251719695 & ((rr = 3272356035 & ((rr = rr >>> Wr & 1227133513) | rr >>> 2)) | rr >>> 4)) | rr >>> 8)) | rr >>> 16)) << 22 >> 22
+     }, Wr.nextCombination = function(rr) {
+       var Wr = rr | rr - 1;
+       return Wr + 1 | (~Wr & -~Wr) - 1 >>> or(rr) + 1
+     }
+   },
+   43174: (rr, Wr, or) => {
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L210-L211` → after: `L203-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L203-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L203-L221) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L210-L211)

```diff
-       unlatch() {
-         this.latched = !1
+       var xr
+     };
+     var mr, xr = or(43181),
+       Vr = or(43206),
+       Zr = or(43211);
+ 
+     function dr(rr, Wr) {
+       for (var or = 0; or < rr; ++or)
+         if (!(Wr[or] <= Wr[or + rr])) return !0;
+       return !1
+     }
+ 
+     function Rr(rr, Wr, or, mr) {
+       for (var xr = 0, Vr = 0, Zr = 0, Rr = rr.length; Zr < Rr; ++Zr) {
+         var gr = rr[Zr];
+         if (!dr(Wr, gr)) {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L213-L214` → after: `L223-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L223-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L223-L244) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L213-L214)

```diff
-       cancel() {
-         null !== this.downAtMs && this.end()
+       return Vr
+     }
+ 
+     function gr(rr, Wr, or, mr) {
+       var dr = rr.length,
+         gr = Wr.length;
+       if (!(dr <= 0 || gr <= 0)) {
+         var Xr = rr[0].length >>> 1;
+         if (!(Xr <= 0)) {
+           var nr, Sr = xr.mallocDouble(2 * Xr * dr),
+             Er = xr.mallocInt32(dr);
+           if ((dr = Rr(rr, Xr, Sr, Er)) > 0) {
+             if (1 === Xr && mr) Vr.init(dr), nr = Vr.sweepComplete(Xr, or, 0, dr, Sr, Er, 0, dr, Sr, Er);
+             else {
+               var Br = xr.mallocDouble(2 * Xr * gr),
+                 Nr = xr.mallocInt32(gr);
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L216-L218` → after: `L246-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L246-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L246-L283) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L216-L218)

```diff
-       end() {
-         const tt = this.token;
-         this.downAtMs = null, this.token = null, this.latched = !1, this.release(tt)
+     }
+ 
+     function Xr(rr, Wr) {
+       mr.push([rr, Wr])
+     }
+   },
+   43215: (rr, Wr) => {
+     var or = "d",
+       mr = "ax",
+       xr = "fp",
+       Vr = "es",
+       Zr = "rs",
+       dr = "re",
+       Rr = "rb",
+       gr = "bs",
+       Xr = "be",
+ ... (22 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L221-L286` → after: `L289-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L289-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L289-L362) · [Before (L221-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L221-L286)

```diff
-     const lt = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       Xt = tt => {
-         let pt = null;
-         const ht = new Mt.e,
-           Lt = () => {
-             pt && (((tt, pt, ht) => {
-               switch (ht.kind) {
-                 case "reload":
-                   return void pt.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void pt.specialActionUp(ht.action);
-                 case "customButton":
-                   return void Qt.gameBridge.send("pressCustomButton", {
- ... (50 more removed lines; see GitHub link above)
+     Wr.partial = Er(!1), Wr.full = Er(!0)
+   },
+   43211: (rr, Wr, or) => {
+     rr.exports = function(rr, Wr, or, Vr, Xr, Ar, fr, wr, Or) {
+       ! function(rr, Wr) {
+         var or = 8 * xr.log2(Wr + 1) * (rr + 1) | 0,
+           Vr = xr.nextPow2(Kr * or);
+         lr.length < Vr && (mr.free(lr), lr = mr.mallocInt32(Vr));
+         var Zr = xr.nextPow2(Lr * or);
+         Qr.length < Zr && (mr.free(Qr), Qr = mr.mallocDouble(Zr))
+       }(rr, Vr + fr);
+       var kr, hr = 0,
+         cr = 2 * rr;
+       Fr(hr++, 0, 0, Vr, 0, fr, or ? 16 : 0, -1 / 0, 1 / 0), or || Fr(hr++, 0, 0, fr, 0, Vr, 1, -1 / 0, 1 / 0);
+       for (; hr > 0;) {
+         var br = (hr -= 1) * Kr,
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L307-L314` → after: `L366-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L366-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L366-L411) · [Before (L307-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L307-L314)

```diff
-       update(tt, pt, ht, Lt, Rt) {
-         if (!Rt) return this.release(), tt.wasPressed(pt);
-         if (null !== this.zoomBodies) return tt.isHeld(pt) || this.endZoom(), !1;
-         const At = this.gesture.update(tt.wasPressed(pt), tt.isHeld(pt), ht, Lt);
-         return "hold" === At && tt.isHeld(pt) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === At
-       }
-       release() {
-         this.gesture.release(), this.endZoom()
+     };
+     var mr = or(43181),
+       xr = or(43189),
+       Vr = or(43215),
+       Zr = Vr.partial,
+       dr = Vr.full,
+       Rr = or(43206),
+       gr = or(43220),
+       Xr = or(43225),
+       nr = 128,
+       Sr = 1 << 22,
+       Er = 1 << 22,
+       Br = Xr("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       Nr = Xr("lo===p0", ["p0"]),
+       Ur = Xr("lo<p0", ["p0"]),
+       zr = Xr("hi<=p0", ["p0"]),
+ ... (30 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L316-L512` → after: `L413-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L413-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L413-L433) · [Before (L316-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L316-L512)

```diff
-       endZoom() {
-         var tt;
-         null === (tt = this.zoomBodies) || void 0 === tt || tt.zoom(!1), this.zoomBodies = null
-       }
-     }
-     var Ht = ht(11270),
-       Vt = ht(11327);
-     const ct = () => Ht.b[(0, Tt.i)().tapHoldTime].wheelMs,
-       zt = () => ((0, kt.b)(), (0, Vt.d)("controllerMenuKey")),
-       Et = (tt, pt, ht) => new jt((ht => {
-         const Lt = tt.bodies();
-         return {
-           bodies: Lt,
-           press: pt(Lt, ht)
-         }
-       }), (tt => {
- ... (181 more removed lines; see GitHub link above)
+     }
+ 
+     function Cr(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
+       var Xr = 2 * rr,
+         nr = dr * Xr,
+         Sr = Rr[nr + Wr];
+       rr: for (var Er = mr, Br = mr * Xr; Er < xr; ++Er, Br += Xr) {
+         var Nr = Zr[Er];
+         if (Nr !== gr) {
+           var Ur = Vr[Br + Wr],
+             zr = Vr[Br + Wr + rr];
+           if (!(Sr < Ur || zr < Sr)) {
+             for (var Dr = Wr + 1; Dr < rr; ++Dr) {
+               Ur = Vr[Br + Dr], zr = Vr[Br + Dr + rr];
+               var pr = Rr[nr + Dr],
+                 Kr = Rr[nr + Dr + rr];
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L516-L545` → after: `L438-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L438-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L438-L476) · [Before (L516-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L516-L545)

```diff
-   45415: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => rt,
-       h: () => Kt,
-       k: () => Ot
-     });
-     var Lt = ht(1516),
-       Rt = ht(6026),
-       At = ht(11412),
-       bt = ht(41063),
-       Ut = ht(2141),
-       Gt = ht(1413),
-       et = ht(10826),
-       kt = ht(11316),
-       mt = ht(11428);
-     const Tt = {
- ... (14 more removed lines; see GitHub link above)
+   43220: (rr, Wr, or) => {
+     rr.exports = function(rr, Wr, or, Zr, dr, Rr) {
+       if (Zr <= or + 1) return or;
+       var gr = or,
+         Xr = Zr,
+         nr = Zr + or >>> 1,
+         Sr = 2 * rr,
+         Er = nr,
+         Br = dr[Sr * nr + Wr];
+       for (; gr < Xr;) {
+         if (Xr - gr < xr) {
+           Vr(rr, Wr, gr, Xr, dr, Rr), Br = dr[Sr * nr + Wr];
+           break
+         }
+         var Nr = Xr - gr,
+           Ur = Math.random() * Nr + gr | 0,
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L549-L563` → after: `L496-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L496-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L496-L521) · [Before (L549-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L549-L563)

```diff
-   45406: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Rt,
-       e: () => Gt,
-       g: () => Ut,
-       i: () => kt,
-       k: () => bt,
-       o: () => At,
-       r: () => et,
-       t: () => mt
-     });
-     var Lt = ht(10775);
-     class Rt {
-       constructor() {
-         this.fullTiltSinceMs = null
+   43225: rr => {
+     rr.exports = function(rr, or) {
+       var mr = "abcdef".split("").concat(or),
+         xr = [];
+       rr.indexOf("lo") >= 0 && xr.push("lo=e[k+n]");
+       rr.indexOf("hi") >= 0 && xr.push("hi=e[k+o]");
+       return mr.push(Wr.replace("_", xr.join()).replace("$", rr)), Function.apply(void 0, mr)
+     };
+     var Wr = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
+   },
+   43208: rr => {
+     rr.exports = function(rr, mr) {
+       mr <= 4 * Wr ? or(0, mr - 1, rr) : gr(0, mr - 1, rr)
+     };
+     var Wr = 32;
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L565-L603` → after: `L523-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L523-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L523-L590) · [Before (L565-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L565-L603)

```diff
-       update(tt, pt, ht) {
-         const Rt = (0, Lt.l)(tt, pt.lookDeadzone);
-         if (Math.hypot(Rt.x, Rt.y) < .9 || Math.abs(Rt.x) < Math.abs(Rt.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = ht);
-         const At = (bt = pt.lookSensitivityX, Math.min(1, 100 / bt));
-         var bt;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (ht - this.fullTiltSinceMs - 250 * At) / (200 * At)))
-       }
-       reset() {
-         this.fullTiltSinceMs = null
-       }
-     }
-     const At = (tt, pt, ht, Rt, At) => {
-         let bt = 1;
-         return "boost" === ht.lookCurve ? bt = tt.update(pt, ht, At) : tt.reset(),
-           function(tt, pt) {
- ... (23 more removed lines; see GitHub link above)
+     }
+ 
+     function mr(rr, Wr, or) {
+       Wr *= 2;
+       var mr = or[rr *= 2],
+         xr = or[rr + 1];
+       or[rr] = or[Wr], or[rr + 1] = or[Wr + 1], or[Wr] = mr, or[Wr + 1] = xr
+     }
+ 
+     function xr(rr, Wr, or) {
+       Wr *= 2, or[rr *= 2] = or[Wr], or[rr + 1] = or[Wr + 1]
+     }
+ 
+     function Vr(rr, Wr, or, mr) {
+       Wr *= 2, or *= 2;
+       var xr = mr[rr *= 2],
+ ... (52 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L606-L611` → after: `L608-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L608-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L608-L641) · [Before (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L606-L611)

```diff
-       Ut = (tt, pt) => pt ? {
-         move: tt.rightStick,
-         look: tt.leftStick
-       } : {
-         move: tt.leftStick,
-         look: tt.rightStick
+       sweepBipartite: function(rr, Wr, or, mr, xr, dr, Sr, Er, zr, Dr) {
+         for (var pr = 0, Kr = 2 * rr, Lr = rr - 1, lr = Kr - 1, Qr = or; Qr < mr; ++Qr) {
+           var Fr = dr[Qr],
+             ar = Kr * Qr;
+           Br[pr++] = xr[ar + Lr], Br[pr++] = -(Fr + 1), Br[pr++] = xr[ar + lr], Br[pr++] = Fr
+         }
+         for (Qr = Sr; Qr < Er; ++Qr) {
+           Fr = Dr[Qr] + Zr;
+           var Cr = Kr * Qr;
+           Br[pr++] = zr[Cr + Lr], Br[pr++] = -Fr, Br[pr++] = zr[Cr + lr], Br[pr++] = Fr
+         }
+         var Ar = pr >>> 1;
+         Vr(Br, Ar);
+         var fr = 0,
+           wr = 0;
+         for (Qr = 0; Qr < Ar; ++Qr) {
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L613-L621` → after: `L643-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L643-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L643-L679) · [Before (L613-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L613-L621)

```diff
-       Gt = (tt, pt) => {
-         const ht = (0, Lt.l)(tt, pt),
-           Rt = Math.min(1, Math.hypot(ht.x, ht.y));
-         return {
-           magnitude: Rt,
-           speed: Math.min(1, Rt / .8),
-           headingOffset: 0 === Rt ? 0 : Math.atan2(ht.x, -ht.y),
-           x: ht.x,
-           y: ht.y
+       sweepComplete: function(rr, Wr, or, mr, xr, Zr, dr, zr, Dr, pr) {
+         for (var Kr = 0, Lr = 2 * rr, lr = rr - 1, Qr = Lr - 1, Fr = or; Fr < mr; ++Fr) {
+           var ar = Zr[Fr] + 1 << 1,
+             Cr = Lr * Fr;
+           Br[Kr++] = xr[Cr + lr], Br[Kr++] = -ar, Br[Kr++] = xr[Cr + Qr], Br[Kr++] = ar
+         }
+         for (Fr = dr; Fr < zr; ++Fr) {
+           ar = pr[Fr] + 1 << 1;
+           var Ar = Lr * Fr;
+           Br[Kr++] = Dr[Ar + lr], Br[Kr++] = 1 | -ar, Br[Kr++] = Dr[Ar + Qr], Br[Kr++] = 1 | ar
+         }
+         var fr = Kr >>> 1;
+         Vr(Br, fr);
+         var wr = 0,
+           Or = 0,
+           kr = 0;
+ ... (21 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L624-L648` → after: `L682-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L682-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L682-L724) · [Before (L624-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L624-L648)

```diff
-       et = (tt, pt) => {
-         let {
-           sprintPressed: ht,
-           magnitude: Lt,
-           autoSprint: Rt,
-           nowMs: At
-         } = pt;
-         const bt = ht ? At : tt.latchedAtMs,
-           Ut = (tt => {
-             let {
-               running: pt,
-               magnitude: ht,
-               sprintPressed: Lt,
-               autoSprint: Rt
-             } = tt;
-             return !(ht < .5) && (!!Lt || !!(Rt && ht >= .9) || pt)
- ... (9 more removed lines; see GitHub link above)
+       scanBipartite: function(rr, Wr, or, mr, xr, dr, Xr, nr, Sr, Er, zr, Dr) {
+         var pr = 0,
+           Kr = 2 * rr,
+           Lr = Wr,
+           lr = Wr + rr,
+           Qr = 1,
+           Fr = 1;
+         mr ? Fr = Zr : Qr = Zr;
+         for (var ar = xr; ar < dr; ++ar) {
+           var Cr = ar + Qr,
+             Ar = Kr * ar;
+           Br[pr++] = Xr[Ar + Lr], Br[pr++] = -Cr, Br[pr++] = Xr[Ar + lr], Br[pr++] = Cr
+         }
+         for (ar = Sr; ar < Er; ++ar) {
+           Cr = ar + Fr;
+           var fr = Kr * ar;
+ ... (27 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L651-L658` → after: `L727-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L727-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L727-L794) · [Before (L651-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L651-L658)

```diff
-       kt = (tt, pt, ht) => ht && tt.gyroAiming && "button" === tt.gyroActivation && tt.gyroButton !== pt ? tt.gyroButton : null,
-       mt = (tt, pt) => pt ? {
-         ...tt,
-         isHeld: ht => ht !== pt && tt.isHeld(ht),
-         wasPressed: ht => ht !== pt && tt.wasPressed(ht),
-         wasReleased: ht => ht !== pt && tt.wasReleased(ht),
-         value: ht => ht === pt ? 0 : tt.value(ht)
-       } : tt
+       scanComplete: function(rr, Wr, or, mr, xr, dr, gr, Xr, nr, Sr, Er) {
+         for (var Nr = 0, Ur = 2 * rr, zr = Wr, Dr = Wr + rr, pr = mr; pr < xr; ++pr) {
+           var Kr = pr + Zr,
+             Lr = Ur * pr;
+           Br[Nr++] = dr[Lr + zr], Br[Nr++] = -Kr, Br[Nr++] = dr[Lr + Dr], Br[Nr++] = Kr
+         }
+         for (pr = Xr; pr < nr; ++pr) {
+           Kr = pr + 1;
+           var lr = Ur * pr;
+           Br[Nr++] = Sr[lr + zr], Br[Nr++] = -Kr
+         }
+         var Qr = Nr >>> 1;
+         Vr(Br, Qr);
+         var Fr = 0;
+         for (pr = 0; pr < Qr; ++pr) {
+           var ar = 0 | Br[2 * pr + 1];
+ ... (52 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L660-L686` → after: `L796-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L796-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L796-L988) · [Before (L660-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L660-L686)

```diff
-   45423: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt,
-       h: () => Lt
-     });
-     const Lt = tt => {
-       let {
-         mode: pt,
-         sneakHeld: ht,
-         sneakPressed: Lt,
-         sneakTogglePressed: Rt,
-         descending: At,
-         canCrouch: bt,
-         toggled: Ut
-       } = tt;
-       return bt ? At ? {
- ... (11 more removed lines; see GitHub link above)
+   43191: rr => {
+     function Wr(rr, or, mr) {
+       var xr = 0 | rr[mr];
+       if (xr <= 0) return [];
+       var Vr, Zr = new Array(xr);
+       if (mr === rr.length - 1)
+         for (Vr = 0; Vr < xr; ++Vr) Zr[Vr] = or;
+       else
+         for (Vr = 0; Vr < xr; ++Vr) Zr[Vr] = Wr(rr, or, mr + 1);
+       return Zr
+     }
+     rr.exports = function(rr, or) {
+       switch ("undefined" === typeof or && (or = 0), typeof rr) {
+         case "number":
+           if (rr > 0) return function(rr, Wr) {
+             var or, mr;
+ ... (177 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L689` → after: `L991-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L991-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L991-L1004) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L689)

```diff
-     class Rt {
+     var mr = or(43156)
+   },
+   43156: rr => {
+     function Wr(rr, Wr) {
+       var or = rr._map[Wr];
+       if (delete rr.hash[Wr], delete rr._map[Wr], or === rr.list.length - 1) rr.list.pop(), rr._idList.pop();
+       else {
+         var mr = rr.list.pop();
+         rr.list[or] = mr;
+         var xr = rr._idList.pop();
+         rr._idList[or] = xr, rr._map[xr] = or
+       }
+     }
+     rr.exports = class {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L691` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L1006) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L691)

```diff
-         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L693-L694` → after: `L1008-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1008-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L1008-L1012) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L693-L694)

```diff
-       lostToPadScreen() {
-         this.regainPending = !0
+       add(rr, Wr) {
+         if ("number" === typeof this._map[rr]) {
+           var or = this._map[rr];
+           this.hash[rr] = Wr, this.list[or] = Wr, this._idList[or] = rr
+         } else this._map[rr] = this.list.length, this.hash[rr] = Wr, this.list.push(Wr), this._idList.push(rr)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L696-L702` → after: `L1014-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1014-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L1014-L1024) · [Before (L696-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L696-L702)

```diff
-       filter(tt, pt) {
-         this.regainPending && (this.regainPending = !1, this.regainedAtMs = pt, this.graceEndsMs = pt + 500);
-         const ht = pt < this.graceEndsMs;
-         return ht && (tt.sneakPressed || tt.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, pt + 300))), tt.sneakHeld ? ht && tt.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
-           sneakHeld: tt.sneakHeld && !this.ignoringHeld,
-           sneakPressed: tt.sneakPressed && !this.ignoringHeld,
-           sneakTogglePressed: tt.sneakTogglePressed && !ht
+       remove(rr) {
+         var Wr = this._map[rr];
+         this.hash[rr] = null, this.list[Wr] = null, this._pendingRemovals.push(rr)
+       }
+       dispose() {
+         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
+       }
+       flush() {
+         for (var rr = 0; rr < this._pendingRemovals.length; rr++) {
+           var or = this._pendingRemovals[rr];
+           null === this.hash[or] && Wr(this, or)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L707-L708` → after: `L1030-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1030-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L1030-L1034) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L707-L708)

```diff
-   45391: (tt, pt, ht) => {
-     ht(11483)
+   43095: rr => {
+     rr.exports = function(rr) {
+       for (var Wr = new Array(rr), or = 0; or < rr; ++or) Wr[or] = or;
+       return Wr
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L710-L800` → after: `L1036-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1036-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/298.js#L1036-L1120) · [Before (L710-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/298.js#L710-L800)

```diff
-   45398: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => ot
-     });
-     var Lt = ht(26),
-       Rt = ht(11412),
-       At = ht(11415),
-       bt = ht(10799),
-       Ut = ht(10817),
-       Gt = ht(10804),
-       et = ht(45406),
-       kt = ht(45415),
-       mt = ht(10826),
-       Tt = ht(10775),
-       Ot = ht(11316),
-       rt = ht(11428);
- ... (75 more removed lines; see GitHub link above)
+   43101: rr => {
+     function Wr(rr) {
+       return !!rr.constructor && "function" === typeof rr.constructor.isBuffer && rr.constructor.isBuffer(rr)
+     }
+     rr.exports = function(rr) {
+       return null != rr && (Wr(rr) || function(rr) {
+         return "function" === typeof rr.readFloatLE && "function" === typeof rr.slice && Wr(rr.slice(0, 0))
+       }(rr) || !!rr._isBuffer)
+     }
+   },
+   43286: (rr, Wr, or) => {
+     rr = or.nmd(rr);
+     var mr = "__lodash_hash_undefined__",
+       xr = 9007199254740991,
+       Vr = "[object Arguments]",
+       Zr = "[object Boolean]",
+ ... (69 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4-L23` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L71) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L23)

```diff
-   44644: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       getBlockFaces: () => Tt,
-       getIngameIconUrl: () => ft,
-       getItemIconUrl: () => rt,
-       getItemTextureUrl: () => Ot,
-       getParticleTextureUrl: () => Kt
-     });
-     var Lt = ht(6360),
-       Rt = ht(41157),
-       At = ht(11923),
-       bt = ht(5546);
-     const Ut = new Set,
-       Gt = new Set;
-     let et = null;
- 
- ... (4 more removed lines; see GitHub link above)
+   41544: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => dr,
+       h: () => Nr,
+       l: () => gr,
+       p: () => Rr
+     });
+     var mr = or(41312),
+       xr = or(41230),
+       Vr = or(41481),
+       Zr = or(41352);
+     class dr {
+       get i4() {
+         return this._isDisposed
+       }
+       constructor(rr, Wr, or) {
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L25-L30` → after: `L73-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L73-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/299.js#L73-L132) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/299.js#L25-L30)

```diff
- 
-     function mt(tt, pt) {
-       try {
-         return (0, At.getDefaultTexture)(tt, pt).url
-       } catch {
-         return kt(tt), null
+     class Rr {
+       get i4() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(rr) {
+         const Wr = 0 != rr;
+         this._instanceDivisor = rr, Wr !== this._instanced && (this._instanced = Wr, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const rr = this.getData();
+         return rr ? Array.isArray(rr) ? rr.length / (this.byteStride / 4) - this.byteOffset / 4 : (rr.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(rr, Wr, or, mr, xr, Zr, nr, Sr, Er, Br) {
+ ... (44 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L35-L49` → after: `L184-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/299.js#L184-L205) · [Before (L35-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/299.js#L35-L49)

```diff
-       var pt, ht;
-       const At = Rt.l[tt];
-       if (!At || At.itemTexture || !At.textureInfo) return null;
-       const {
-         textureInfo: Ut,
-         texturePerSide: Gt
-       } = At, et = tt => {
-         return "string" === typeof(pt = Gt && Array.isArray(Ut) ? Ut[Gt[tt]] : Ut) ? mt(pt, bt.g.BLOCK) : pt && "object" === typeof pt && "animTextures" in pt ? mt((0, Lt.l)(pt), bt.g.BLOCK) : null;
-         var pt
-       }, kt = et(2);
-       return kt ? {
-         top: kt,
-         left: null !== (pt = et(4)) && void 0 !== pt ? pt : kt,
-         right: null !== (ht = et(0)) && void 0 !== ht ? ht : kt
-       } : null
+       switch (rr) {
+         case Rr.UVKind:
+         case Rr.UV2Kind:
+         case Rr.UV3Kind:
+         case Rr.UV4Kind:
+         case Rr.UV5Kind:
+         case Rr.UV6Kind:
+           return 2;
+         case Rr.NormalKind:
+         case Rr.PositionKind:
+           return 3;
+         case Rr.ColorKind:
+         case Rr.ColorInstanceKind:
+         case Rr.MatricesIndicesKind:
+         case Rr.MatricesIndicesExtraKind:
+         case Rr.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L53-L55` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/299.js#L209) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/299.js#L53-L55)

```diff
-       var pt;
-       const ht = Rt.l[tt];
-       return mt(null !== (pt = null === ht || void 0 === ht ? void 0 : ht.itemTexture) && void 0 !== pt ? pt : "string" === typeof(null === ht || void 0 === ht ? void 0 : ht.textureInfo) ? ht.textureInfo : tt, bt.g.ITEM)
+       return rr instanceof Int8Array ? Rr.BYTE : rr instanceof Uint8Array ? Rr.UNSIGNED_BYTE : rr instanceof Int16Array ? Rr.SHORT : rr instanceof Uint16Array ? Rr.UNSIGNED_SHORT : rr instanceof Int32Array ? Rr.INT : rr instanceof Uint32Array ? Rr.UNSIGNED_INT : Rr.FLOAT
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L59-L60` → after: `L213-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L213-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/299.js#L213-L303) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/299.js#L59-L60)

```diff
-       var pt, ht;
-       return Rt.l[tt] ? null !== (pt = null === (ht = Tt(tt)) || void 0 === ht ? void 0 : ht.top) && void 0 !== pt ? pt : Ot(tt) : null
+       return (0, Vr.p)(rr)
+     }
+ 
+     function Sr(rr, Wr, or, mr, xr, Zr, dr, Rr) {
+       (0, Vr.h)(rr, Wr, or, mr, xr, Zr, dr, ((rr, Wr) => {
+         for (let or = 0; or < mr; or++) Rr(rr[or], Wr + or)
+       }))
+     }
+ 
+     function Er(rr, Wr, or, mr, xr, Zr, dr, Rr) {
+       return (0, Vr.m)(rr, Wr, or, mr, xr, Zr, dr, Rr)
+     }
+     Rr._Counter = 0, Rr.BYTE = 5120, Rr.UNSIGNED_BYTE = 5121, Rr.SHORT = 5122, Rr.UNSIGNED_SHORT = 5123, Rr.INT = 5124, Rr.UNSIGNED_INT = 5125, Rr.FLOAT = 5126, Rr.HALF_FLOAT = 5131, Rr.PositionKind = "position", Rr.NormalKind = "normal", Rr.TangentKind = "tangent", Rr.UVKind = " … [truncated]
+     let Br = !1;
+ 
+     function Nr() {
+ ... (75 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L64` → after: `L307-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L307-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/299.js#L307-L443) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/299.js#L64)

```diff
-       return mt(tt, bt.g.ICON)
+       switch (rr) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${rr}'`)
+       }
+     }
+ ... (121 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L68-L71` → after: `L447-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L447-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/299.js#L447-L462) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/299.js#L68-L71)

```diff
-       try {
-         return ht(5697)(`./${tt}.png`)
-       } catch {
-         return kt(tt), null
+       const Wr = rr.buffer;
+       if (Wr instanceof ArrayBuffer) return rr;
+       const or = new ArrayBuffer(rr.byteLength);
+       return new Uint8Array(or).set(new Uint8Array(Wr, rr.byteOffset, rr.byteLength)), or
+     }
+   },
+   41312: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => mr
+     });
+     class mr {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = mr._Counter++
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L75` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/299.js#L467) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/299.js#L75)

```diff
-   41186: (tt, pt, ht) => {
+   41630: (rr, Wr, or) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L79-L235` → after: `L471-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L471-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/299.js#L471-L1144) · [Before (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/299.js#L79-L235)

```diff
-     const Lt = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (141 more removed lines; see GitHub link above)
+     var mr = or(41414),
+       xr = or(41421),
+       Vr = or(41527),
+       Zr = or(41203),
+       dr = or(41374),
+       Rr = or(41633),
+       gr = or(41230),
+       Xr = or(41263),
+       nr = or(41637),
+       Sr = or(41599),
+       Er = or(41342),
+       Br = or(41440);
+     let Nr = (() => {
+       var rr;
+       let Wr, or, Nr, Ur, zr, Dr, pr, Kr, Lr, lr, Qr, Fr, ar, Cr, Ar, fr, wr, Or, kr = Rr.e,
+         hr = [],
+ ... (658 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/300.js#L4)

```diff
-   41232: (tt, pt, ht) => {
+   41614: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L172` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/300.js#L6) · [Before (L6-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/300.js#L6-L172)

```diff
-       d: () => At,
-       e: () => Lt,
-       i: () => Rt
-     });
-     const Lt = 1 / 2.2,
-       Rt = 2.2;
-     Math.sqrt(5);
-     let At = .001
-   },
-   41267: (tt, pt, ht) => {
-     function Lt(tt) {
-       return parseInt(tt.toString().replace(/\W/g, ""))
-     }
- 
-     function Rt(tt, pt) {
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
- ... (151 more removed lines; see GitHub link above)
+       c: () => Cr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L174-L175` → after: `L8-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L8-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L1033) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/300.js#L174-L175)

```diff
-     var Lt = ht(41225);
-     (0, Lt.k)()
+     var mr = or(41414),
+       xr = or(41421),
+       Vr = or(41374),
+       Zr = or(41621),
+       dr = or(41657),
+       Rr = or(41583),
+       gr = or(41513);
+     let Xr = (() => {
+       var rr;
+       let Wr, or, Zr, dr, Xr, nr, Sr, Er, Br, Nr, Ur, zr = [],
+         Dr = [],
+         pr = [],
+         Kr = [],
+         Lr = [],
+         lr = [],
+         Qr = [],
+ ... (1010 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L177-L186` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/300.js#L1035) · [Before (L177-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/300.js#L177-L186)

```diff
-   41239: (tt, pt, ht) => {
-     function Lt(tt, pt) {
-       const ht = [];
-       for (let Lt = 0; Lt < tt; ++Lt) ht.push(pt());
-       return ht
-     }
- 
-     function Rt(tt, pt) {
-       return Lt(tt, pt)
-     }
+   41835: (rr, Wr, or) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L188-L189` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/300.js#L1037) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/300.js#L188-L189)

```diff
-       c: () => Lt,
-       f: () => Rt,
+       e: () => Lr,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L192-L201` → after: `L1040-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L1040-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/300.js#L1040-L1381) · [Before (L192-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/300.js#L192-L201)

```diff
-     const At = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function bt(tt, pt) {
-       const ht = At.map((ht => function(tt, pt, ht) {
-         const Lt = tt[pt];
-         if ("function" !== typeof Lt) return null;
-         const Rt = function() {
-           const Lt = tt.length,
-             At = Rt.previous.apply(tt, arguments);
-           return ht(pt, Lt), At
+     var mr = or(41457),
+       xr = or(41544),
+       Vr = or(41794),
+       Zr = or(41842),
+       dr = or(41690),
+       Rr = or(41440),
+       gr = or(41510),
+       Xr = or(41374),
+       nr = or(41759),
+       Sr = or(41754),
+       Er = or(41740),
+       Br = or(41731),
+       Nr = or(41767);
+     const Ur = {
+       effect: null,
+       subMesh: null
+ ... (326 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L203-L207` → after: `L1383-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L1383-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/300.js#L1383-L1426) · [Before (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/300.js#L203-L207)

```diff
-         return Lt.next = Rt, Rt.previous = Lt, tt[pt] = Rt, () => {
-           const ht = Rt.previous;
-           if (!ht) return;
-           const Lt = Rt.next;
-           Lt ? (ht.next = Lt, Lt.previous = ht) : (ht.next = void 0, tt[pt] = ht), Rt.next = void 0, Rt.previous = void 0
+         const or = Object.keys(this._options);
+         for (const mr of or) {
+           const rr = this._options[mr];
+           Array.isArray(rr) && (this._options[mr] = rr.slice(0))
+         }
+         this.stencil.copyTo(Wr.stencil);
+         for (const mr in this._textures) Wr.setTexture(mr, this._textures[mr]);
+         for (const mr in this._internalTextures) Wr.setInternalTexture(mr, this._internalTextures[mr]);
+         for (const mr in this._textureArrays) Wr.setTextureArray(mr, this._textureArrays[mr]);
+         for (const mr in this._externalTextures) Wr.setExternalTexture(mr, this._externalTextures[mr]);
+         for (const mr in this._ints) Wr.setInt(mr, this._ints[mr]);
+         for (const mr in this._uints) Wr.setUInt(mr, this._uints[mr]);
+         for (const mr in this._floats) Wr.setFloat(mr, this._floats[mr]);
+         for (const mr in this._floatsArrays) Wr.setFloats(mr, this._floatsArrays[mr]);
+         for (const mr in this._colors3) Wr.setColor3(mr, this._colors3[mr]);
+         for (const mr in this._colors3Arrays) Wr._colors3Arrays[mr] = this._colors3Arrays[mr];
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L209-L211` → after: `L1428-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L1428-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/300.js#L1428-L1474) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/300.js#L209-L211)

```diff
-       }(tt, ht, pt)));
-       return () => {
-         for (const tt of ht) tt?.()
+         this._textures = {}, this._internalTextures = {}, super.dispose(rr, Wr, or)
+       }
+       serialize() {
+         const rr = Rr.c.Serialize(this);
+         let Wr;
+         for (Wr in rr.customType = "BABYLON.ShaderMaterial", rr.uniqueId = this.uniqueId, rr.options = this._options, rr.shaderPath = this._shaderPath, rr.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, rr.stencil = this.stencil.serialize(), rr.textures = {}, this._texture … [truncated]
+         for (Wr in rr.textureArrays = {}, this._textureArrays) {
+           rr.textureArrays[Wr] = [];
+           const or = this._textureArrays[Wr];
+           for (let mr = 0; mr < or.length; mr++) rr.textureArrays[Wr].push(or[mr].serialize())
+         }
+         for (Wr in rr.ints = {}, this._ints) rr.ints[Wr] = this._ints[Wr];
+         for (Wr in rr.uints = {}, this._uints) rr.uints[Wr] = this._uints[Wr];
+         for (Wr in rr.floats = {}, this._floats) rr.floats[Wr] = this._floats[Wr];
+         for (Wr in rr.floatsArrays = {}, this._floatsArrays) rr.floatsArrays[Wr] = this._floatsArrays[Wr];
+         for (Wr in rr.colors3 = {}, this._colors3) {
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L214-L223` → after: `L1477-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L1477-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/300.js#L1477-L1570) · [Before (L214-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/300.js#L214-L223)

```diff
-   },
-   41278: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => At,
-       e: () => Rt
-     });
-     const Lt = {};
- 
-     function Rt(tt, pt) {
-       Lt[tt] = pt
+     zr.SnippetUrl = "https://snippet.babylonjs.com";
+     var Dr, pr, Kr = or(41263);
+     class Lr extends Vr.e {
+       _isShaderMaterial(rr) {
+         return !!rr && "ShaderMaterial" === rr.getClassName()
+       }
+       constructor(rr) {
+         let Wr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           Vr = arguments.length > 5 ? arguments[5] : void 0,
+           Zr = arguments.length > 6 ? arguments[6] : void 0,
+           dr = arguments.length > 7 ? arguments[7] : void 0;
+         super(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Wr, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Vr, this.useVertexAlpha = Zr, this.color = new  … [truncated]
+         const Rr = {
+           attributes: [xr.p.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+ ... (78 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L225-L227` → after: `L1572-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L1572-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/300.js#L1572-L1579) · [Before (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/300.js#L225-L227)

```diff
- 
-     function At(tt) {
-       return Lt[tt]
+     Lr.ForceGLSL = !1;
+     class lr extends Zr.b {
+       constructor(rr, Wr) {
+         super(rr, Wr), this.intersectionThreshold = Wr.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L3)

```diff
- export const ids = [301, 307];
+ export const ids = [301];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L5-L25` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L6) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L5-L25)

```diff
-   42504: tt => {
-     tt.exports = function(tt) {
-       return null != tt && null != tt.constructor && "function" === typeof tt.constructor.isBuffer && tt.constructor.isBuffer(tt)
-     }
-   },
-   42483: (tt, pt, ht) => {
-     var Lt = ht(42492),
-       Rt = ht(42500),
-       At = ht(42504);
-     ht.g.__TYPEDARRAY_POOL || (ht.g.__TYPEDARRAY_POOL = {
-       UINT8: Rt([32, 0]),
-       UINT16: Rt([32, 0]),
-       UINT32: Rt([32, 0]),
-       INT8: Rt([32, 0]),
-       INT16: Rt([32, 0]),
-       INT32: Rt([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   41860: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => Io
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L27-L31` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L12) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L27-L31)

```diff
-     var bt = "undefined" !== typeof Uint8ClampedArray,
-       Ut = ht.g.__TYPEDARRAY_POOL;
-     Ut.UINT8C || (Ut.UINT8C = Rt([32, 0])), Ut.BUFFER || (Ut.BUFFER = Rt([32, 0]));
-     var Gt = Ut.DATA,
-       et = Ut.BUFFER;
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr);
+     const Zr = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       dr = 3e3;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L34-L38` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L15) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L34-L38)

```diff
-       if (tt) {
-         var pt = tt.length || tt.byteLength,
-           ht = Lt.log2(pt);
-         Gt[ht].push(tt)
-       }
+       return rr.down && rr.inPlay && !rr.bound
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L41-L49` → after: `L18-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L18-L25) · [Before (L41-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L41-L49)

```diff
-     function mt(tt) {
-       tt = Lt.nextPow2(tt);
-       var pt = Lt.log2(tt),
-         ht = Gt[pt];
-       return ht.length > 0 ? ht.pop() : new ArrayBuffer(tt)
-     }
- 
-     function Tt(tt) {
-       return new Uint8Array(mt(tt), 0, tt)
+     function gr(rr, Wr) {
+       let or = 0,
+         mr = rr.length;
+       for (; or < mr;) {
+         const xr = or + mr >> 1;
+         rr[xr].atMs <= Wr ? or = xr + 1 : mr = xr
+       }
+       return or - 1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L53` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L29-L33) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L53)

```diff
-       return new Uint16Array(mt(2 * tt), 0, tt)
+       let {
+         code: Wr,
+         unbound: or
+       } = rr;
+       return `${Wr}:${or}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L56-L58` → after: `L36-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L36-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L36-L72) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L56-L58)

```diff
-     function rt(tt) {
-       return new Uint32Array(mt(4 * tt), 0, tt)
-     }
+     function nr(rr, Wr) {
+       return Wr[1] - rr[1] || (rr[0] < Wr[0] ? -1 : 1)
+     }
+     const Sr = {
+       Mouse1: "Left click",
+       Mouse2: "Middle click",
+       Mouse3: "Right click",
+       Mouse4: "Back button",
+       Mouse5: "Forward button",
+       Space: "Space",
+       Escape: "Esc",
+       ShiftLeft: "Shift",
+       ShiftRight: "Right Shift",
+       ControlLeft: "Ctrl",
+       ControlRight: "Right Ctrl",
+       AltLeft: "Alt",
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L61` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L75-L79) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L61)

```diff
-       return new Int8Array(mt(tt), 0, tt)
+       var Wr;
+       const or = Sr[rr];
+       if (void 0 !== or) return or;
+       const mr = null !== (Wr = /^(?:Key|Digit)(.)$/.exec(rr)) && void 0 !== Wr ? Wr : /^Numpad(.+)$/.exec(rr);
+       return null !== mr ? rr.startsWith("Numpad") ? `Num ${mr[1]}` : mr[1] : rr
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L65` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L87-L91) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L65)

```diff
-       return new Int16Array(mt(2 * tt), 0, tt)
+       const Wr = Math.max(0, Math.floor(rr / 1e3)),
+         or = Math.floor(Wr / 3600),
+         mr = Math.floor(Wr % 3600 / 60),
+         xr = String(Wr % 60).padStart(2, "0");
+       return or > 0 ? `${or}:${String(mr).padStart(2,"0")}:${xr}` : `${mr}:${xr}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L68-L69` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L94-L95) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L68-L69)

```diff
-     function it(tt) {
-       return new Int32Array(mt(4 * tt), 0, tt)
+     function pr(rr, Wr) {
+       return getComputedStyle(rr).getPropertyValue(Wr).trim()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L72-L73` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L98-L106) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L72-L73)

```diff
-     function qt(tt) {
-       return new Float32Array(mt(4 * tt), 0, tt)
+     function Kr(rr, Wr) {
+       switch (rr.kind) {
+         case "note":
+           return rr.label;
+         case "hidden":
+           return Wr.tabHidden;
+         default:
+           return Wr[rr.kind]
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L77` → after: `L110-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L110-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L110-L127) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L77)

```diff
-       return new Float64Array(mt(8 * tt), 0, tt)
+       let {
+         draw: Wr,
+         className: or
+       } = rr;
+       const xr = (0, mr.useRef)(null);
+       return (0, mr.useEffect)((() => {
+         const rr = xr.current,
+           or = rr.getContext("2d");
+         if (null === Wr || null === or) return;
+         const {
+           clientWidth: mr,
+           clientHeight: Vr
+         } = rr, Zr = window.devicePixelRatio;
+         rr.width = Math.round(mr * Zr), rr.height = Math.round(Vr * Zr), or.setTransform(Zr, 0, 0, Zr, 0, 0), Wr(or, mr, Vr, rr)
+       }), [Wr]), (0, Ur.jsx)("canvas", {
+         ref: xr,
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L81` → after: `L131-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L131-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L131-L350) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L81)

```diff
-       return bt ? new Uint8ClampedArray(mt(tt), 0, tt) : Tt(tt)
+       let {
+         controller: Wr,
+         frames: or,
+         input: xr,
+         markers: Vr,
+         inactiveRanges: Zr,
+         videoGaps: gr,
+         labels: Xr
+       } = rr;
+       const {
+         timeline: Sr
+       } = Wr, lr = (0, mr.useRef)(null), [Qr, Fr] = (0, mr.useState)(0), [ar, Cr] = (0, mr.useState)(null), Ar = (0, mr.useRef)(null), fr = Math.max(1, Sr.durationMs);
+       ! function(rr, Wr, or) {
+         (0, mr.useEffect)((() => {
+           let mr = 0,
+             xr = NaN;
+ ... (204 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L85-L128` → after: `L365-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L365-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L365-L371) · [Before (L85-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L85-L128)

```diff
-       return new DataView(mt(tt), 0, tt)
-     }
-     pt.free = function(tt) {
-       if (At(tt)) et[Lt.log2(tt.length)].push(tt);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(tt) && (tt = tt.buffer), !tt) return;
-         var pt = tt.length || tt.byteLength,
-           ht = 0 | Lt.log2(pt);
-         Gt[ht].push(tt)
-       }
-     }, pt.freeUint8 = pt.freeUint16 = pt.freeUint32 = pt.freeInt8 = pt.freeInt16 = pt.freeInt32 = pt.freeFloat32 = pt.freeFloat = pt.freeFloat64 = pt.freeDouble = pt.freeUint8Clamped = pt.freeDataView = function(tt) {
-       kt(tt.buffer)
-     }, pt.freeArrayBuffer = kt, pt.freeBuffer = function(tt) {
-       et[Lt.log2(tt.length)].push(tt)
-     }, pt.malloc = function(tt, pt) {
-       if (void 0 === pt || "arraybuffer" === pt) return mt(tt);
- ... (28 more removed lines; see GitHub link above)
+       const Wr = rr.filter((rr => rr.endMs > rr.startMs)).sort(((rr, Wr) => rr.startMs - Wr.startMs)),
+         or = [];
+       for (const mr of Wr) {
+         const rr = or.at(-1);
+         void 0 !== rr && mr.startMs <= rr.endMs ? rr.endMs = Math.max(rr.endMs, mr.endMs) : or.push({
+           ...mr
+         })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L130-L132` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L373) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L130-L132)

```diff
-       return null
-     }, pt.mallocArrayBuffer = mt, pt.mallocUint8 = Tt, pt.mallocUint16 = Ot, pt.mallocUint32 = rt, pt.mallocInt8 = ft, pt.mallocInt16 = Kt, pt.mallocInt32 = it, pt.mallocFloat32 = pt.mallocFloat = qt, pt.mallocFloat64 = pt.mallocDouble = ot, pt.mallocUint8Clamped = It, pt.mallocD … [truncated]
-       for (var tt = 0; tt < 32; ++tt) Ut.UINT8[tt].length = 0, Ut.UINT16[tt].length = 0, Ut.UINT32[tt].length = 0, Ut.INT8[tt].length = 0, Ut.INT16[tt].length = 0, Ut.INT32[tt].length = 0, Ut.FLOAT[tt].length = 0, Ut.DOUBLE[tt].length = 0, Ut.UINT8C[tt].length = 0, Gt[tt].length  … [truncated]
+       return or
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L134-L201` → after: `L375-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L375-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L375-L380) · [Before (L134-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L134-L201)

```diff
-   },
-   42492: (tt, pt) => {
-     function ht(tt) {
-       var pt = 32;
-       return (tt &= -tt) && pt--, 65535 & tt && (pt -= 16), 16711935 & tt && (pt -= 8), 252645135 & tt && (pt -= 4), 858993459 & tt && (pt -= 2), 1431655765 & tt && (pt -= 1), pt
-     }
-     pt.INT_BITS = 32, pt.INT_MAX = 2147483647, pt.INT_MIN = -1 << 31, pt.sign = function(tt) {
-       return (tt > 0) - (tt < 0)
-     }, pt.abs = function(tt) {
-       var pt = tt >> 31;
-       return (tt ^ pt) - pt
-     }, pt.min = function(tt, pt) {
-       return pt ^ (tt ^ pt) & -(tt < pt)
-     }, pt.max = function(tt, pt) {
-       return tt ^ (tt ^ pt) & -(tt < pt)
-     }, pt.isPow2 = function(tt) {
- ... (52 more removed lines; see GitHub link above)
+     class Gr {
+       constructor(rr) {
+         this.zS = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.zS = br(rr), this.positionStarts = [];
+         let Wr = 0;
+         for (const or of this.zS) this.positionStarts.push(Wr), Wr += or.endMs - or.startMs;
+         this.durationMs = Wr
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L203-L220` → after: `L382-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L382-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L382-L393) · [Before (L203-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L203-L220)

```diff
-       var Rt
-     };
-     var Lt, Rt = ht(42483),
-       At = ht(42507),
-       bt = ht(42518);
- 
-     function Ut(tt, pt) {
-       for (var ht = 0; ht < tt; ++ht)
-         if (!(pt[ht] <= pt[ht + tt])) return !0;
-       return !1
-     }
- 
-     function Gt(tt, pt, ht, Lt) {
-       for (var Rt = 0, At = 0, bt = 0, Gt = tt.length; bt < Gt; ++bt) {
-         var et = tt[bt];
-         if (!Ut(pt, et)) {
- ... (2 more removed lines; see GitHub link above)
+       get startMs() {
+         var rr, Wr;
+         return null !== (rr = null === (Wr = this.zS[0]) || void 0 === Wr ? void 0 : Wr.startMs) && void 0 !== rr ? rr : 0
+       }
+       get endMs() {
+         var rr, Wr;
+         return null !== (rr = null === (Wr = this.zS.at(-1)) || void 0 === Wr ? void 0 : Wr.endMs) && void 0 !== rr ? rr : 0
+       }
+       toPosition(rr) {
+         for (let Wr = 0; Wr < this.zS.length; Wr++) {
+           const or = this.zS[Wr];
+           if (rr < or.endMs) return this.positionStarts[Wr] + Math.max(0, rr - or.startMs)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L223-L243` → after: `L397-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L397-L409) · [Before (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L223-L243)

```diff
-       return At
-     }
- 
-     function et(tt, pt, ht, Lt) {
-       var Ut = tt.length,
-         et = pt.length;
-       if (!(Ut <= 0 || et <= 0)) {
-         var kt = tt[0].length >>> 1;
-         if (!(kt <= 0)) {
-           var mt, Tt = Rt.mallocDouble(2 * kt * Ut),
-             Ot = Rt.mallocInt32(Ut);
-           if ((Ut = Gt(tt, kt, Tt, Ot)) > 0) {
-             if (1 === kt && Lt) At.init(Ut), mt = At.sweepComplete(kt, ht, 0, Ut, Tt, Ot, 0, Ut, Tt, Ot);
-             else {
-               var rt = Rt.mallocDouble(2 * kt * et),
-                 ft = Rt.mallocInt32(et);
- ... (5 more removed lines; see GitHub link above)
+       toTime(rr) {
+         const Wr = Math.max(0, Math.min(this.durationMs, rr));
+         for (let or = this.zS.length - 1; or >= 0; or--)
+           if (Wr >= this.positionStarts[or]) return this.zS[or].startMs + (Wr - this.positionStarts[or]);
+         return this.startMs
+       }
+       contains(rr) {
+         return this.zS.some((Wr => rr >= Wr.startMs && rr < Wr.endMs))
+       }
+       nextPlayableTime(rr) {
+         for (const Wr of this.zS) {
+           if (rr < Wr.startMs) return Wr.startMs;
+           if (rr < Wr.endMs) return rr
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L266-L393` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L416) · [Before (L266-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L266-L393)

```diff
-       var pt = "bruteForce" + (tt ? "Full" : "Partial"),
-         Lt = [],
-         bt = Tt.slice();
-       tt || bt.splice(3, 0, Rt);
-       var Ut = ["function " + pt + "(" + bt.join() + "){"];
- 
-       function Gt(pt, Rt) {
-         var bt = function(tt, pt, Lt) {
-           var Rt = "bruteForce" + (tt ? "Red" : "Blue") + (pt ? "Flip" : "") + (Lt ? "Full" : ""),
-             bt = ["function ", Rt, "(", Tt.join(), "){", "var ", At, "=2*", ht, ";"],
-             Ut = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
-             Gt = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Lt ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
-           return tt ? bt.push(Ut, "Q", ":", Gt) : bt.push(Gt, "Q", ":", Ut), Lt ? bt.push("if(y1<x0||x1<y0)continue;") : pt ? bt.push("if(y0<=x0||x1<y0)continue;") : bt.push("if(y0<x0||x1<y0)continue;"), bt.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
-             name: Rt,
-             code: bt.join("")
-           }
- ... (112 more removed lines; see GitHub link above)
+       return [...rr].sort(((rr, Wr) => rr.startMs - Wr.startMs))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L396-L411` → after: `L419-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L419-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L419-L432) · [Before (L396-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L396-L411)

```diff
-     function Mt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
-       var mt = 2 * tt,
-         Tt = Gt * mt,
-         Ot = et[Tt + pt];
-       tt: for (var rt = Rt, ft = Rt * mt; rt < At; ++rt, ft += mt) {
-         var Kt = bt[ft + pt],
-           it = bt[ft + pt + tt];
-         if (!(Ot < Kt || it < Ot) && (!Lt || Ot !== Kt)) {
-           for (var qt, ot = Ut[rt], It = pt + 1; It < tt; ++It) {
-             Kt = bt[ft + It], it = bt[ft + It + tt];
-             var Qt = et[Tt + It],
-               Yt = et[Tt + It + tt];
-             if (it < Qt || Yt < Kt) continue tt
-           }
-           if (void 0 !== (qt = Lt ? ht(kt, ot) : ht(ot, kt))) return qt
-         }
+     function er(rr, Wr) {
+       let or = 1 / 0,
+         mr = -1 / 0;
+       const xr = rr => {
+         or = Math.min(or, rr), mr = Math.max(mr, rr)
+       };
+       for (const Vr of [...rr.videoSegments, ...rr.telemetryChunks]) xr(Vr.startMs), xr(Vr.endMs);
+       for (const Vr of rr.domEvents) xr(Wr.toEpoch(Vr.timestamp));
+       return or < mr ? {
+         startMs: or,
+         endMs: mr
+       } : {
+         startMs: 0,
+         endMs: 0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L414-L434` → after: `L435-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L435-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L435-L465) · [Before (L414-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L414-L434)

```diff
- 
-     function Ct(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
-       var kt = 2 * tt,
-         mt = Ut * kt,
-         Tt = Gt[mt + pt];
-       tt: for (var Ot = Lt, rt = Lt * kt; Ot < Rt; ++Ot, rt += kt) {
-         var ft = bt[Ot];
-         if (ft !== et) {
-           var Kt = At[rt + pt],
-             it = At[rt + pt + tt];
-           if (!(Tt < Kt || it < Tt)) {
-             for (var qt = pt + 1; qt < tt; ++qt) {
-               Kt = At[rt + qt], it = At[rt + qt + tt];
-               var ot = Gt[mt + qt],
-                 It = Gt[mt + qt + tt];
-               if (it < ot || It < Kt) continue tt
- ... (5 more removed lines; see GitHub link above)
+     class Ir {
+       constructor(rr, Wr) {
+         this.wallNowMs = Wr, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = rr, this.anchorWallMs = Wr()
+       }
+       get playing() {
+         return this.playingState
+       }
+       get speed() {
+         return this.speedState
+       }
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
+       }
+       timeAtWall(rr) {
+         return this.playingState ? this.anchorTimeMs + (rr - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L437-L476` → after: `L468-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L468-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L468-L478) · [Before (L437-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L437-L476)

```diff
-   },
-   42534: (tt, pt, ht) => {
-     tt.exports = function(tt, pt, ht, bt, Ut, Gt) {
-       if (bt <= ht + 1) return ht;
-       var et = ht,
-         kt = bt,
-         mt = bt + ht >>> 1,
-         Tt = 2 * tt,
-         Ot = mt,
-         rt = Ut[Tt * mt + pt];
-       for (; et < kt;) {
-         if (kt - et < Rt) {
-           At(tt, pt, et, kt, Ut, Gt), rt = Ut[Tt * mt + pt];
-           break
-         }
-         var ft = kt - et,
- ... (24 more removed lines; see GitHub link above)
+     const vr = "bloxd-clock";
+     class Mr {
+       constructor(rr) {
+         this.samples = void 0, this.samples = [];
+         for (const or of rr) {
+           var Wr;
+           const rr = or.data;
+           or.type === cr.d.Custom && (null === rr || void 0 === rr ? void 0 : rr.tag) === vr && "number" === typeof(null === (Wr = rr.payload) || void 0 === Wr ? void 0 : Wr.epochMs) && this.samples.push({
+             domMs: or.timestamp,
+             offsetMs: rr.payload.epochMs - or.timestamp
+           })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L479-L492` → after: `L482-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L482-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L482-L494) · [Before (L479-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L479-L492)

```diff
-       return Lt(tt, pt, ht, mt, Ut, Gt, Ut[Tt * mt + pt])
-     };
-     var Lt = ht(42540)("lo<p0", ["p0"]),
-       Rt = 8;
- 
-     function At(tt, pt, ht, Lt, Rt, At) {
-       for (var bt = 2 * tt, Ut = bt * (ht + 1) + pt, Gt = ht + 1; Gt < Lt; ++Gt, Ut += bt)
-         for (var et = Rt[Ut], kt = Gt, mt = bt * (Gt - 1); kt > ht && Rt[mt + pt] > et; --kt, mt -= bt) {
-           for (var Tt = mt, Ot = mt + bt, rt = 0; rt < bt; ++rt, ++Tt, ++Ot) {
-             var ft = Rt[Tt];
-             Rt[Tt] = Rt[Ot], Rt[Ot] = ft
-           }
-           var Kt = At[kt];
-           At[kt] = At[kt - 1], At[kt - 1] = Kt
+       toEpoch(rr) {
+         return rr + this.offsetAtDom(rr)
+       }
+       toDom(rr) {
+         return rr - this.offsetAtDom(rr)
+       }
+       offsetAtDom(rr) {
+         var Wr, or;
+         let mr = 0,
+           xr = this.samples.length - 1;
+         for (; mr < xr;) {
+           const Wr = Math.ceil((mr + xr) / 2);
+           this.samples[Wr].domMs <= rr ? mr = Wr : xr = Wr - 1
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L494-L510` → after: `L496-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L496-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L496-L508) · [Before (L494-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L494-L510)

```diff
-     }
-   },
-   42540: tt => {
-     tt.exports = function(tt, ht) {
-       var Lt = "abcdef".split("").concat(ht),
-         Rt = [];
-       tt.indexOf("lo") >= 0 && Rt.push("lo=e[k+n]");
-       tt.indexOf("hi") >= 0 && Rt.push("hi=e[k+o]");
-       return Lt.push(pt.replace("_", Rt.join()).replace("$", tt)), Function.apply(void 0, Lt)
-     };
-     var pt = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
-   },
-   42511: tt => {
-     tt.exports = function(tt, Lt) {
-       Lt <= 4 * pt ? ht(0, Lt - 1, tt) : et(0, Lt - 1, tt)
-     };
- ... (1 more removed lines; see GitHub link above)
+         return null !== (Wr = null === (or = this.samples[mr]) || void 0 === or ? void 0 : or.offsetMs) && void 0 !== Wr ? Wr : 0
+       }
+     }
+     const Jr = new Set([cr.e.MouseMove, cr.e.MouseInteraction, cr.e.Scroll, cr.e.Input, cr.e.TouchMove, cr.e.Drag]),
+       qr = "bloxd-active",
+       Hr = "player_death",
+       ur = "error",
+       Tr = {
+         $exception: "error",
+         [ur]: "error",
+         death: "death",
+         [Hr]: "death"
+       };
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L513-L519` → after: `L511-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L511-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L511-L522) · [Before (L513-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L513-L519)

```diff
-       for (var Lt = 2 * (tt + 1), Rt = tt + 1; Rt <= pt; ++Rt) {
-         for (var At = ht[Lt++], bt = ht[Lt++], Ut = Rt, Gt = Lt - 2; Ut-- > tt;) {
-           var et = ht[Gt - 2],
-             kt = ht[Gt - 1];
-           if (et < At) break;
-           if (et === At && kt < bt) break;
-           ht[Gt] = et, ht[Gt + 1] = kt, Gt -= 2
+       return function(rr, Wr) {
+         const or = [];
+         for (const mr of rr) {
+           let rr = mr.startMs;
+           for (const xr of Wr) xr.endMs <= rr || xr.startMs >= mr.endMs || (xr.startMs > rr && or.push({
+             startMs: rr,
+             endMs: xr.startMs
+           }), rr = Math.max(rr, xr.endMs));
+           rr < mr.endMs && or.push({
+             startMs: rr,
+             endMs: mr.endMs
+           })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L521-L529` → after: `L524-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L524-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L524-L535) · [Before (L521-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L521-L529)

```diff
-         ht[Gt] = At, ht[Gt + 1] = bt
-       }
-     }
- 
-     function Lt(tt, pt, ht) {
-       pt *= 2;
-       var Lt = ht[tt *= 2],
-         Rt = ht[tt + 1];
-       ht[tt] = ht[pt], ht[tt + 1] = ht[pt + 1], ht[pt] = Lt, ht[pt + 1] = Rt
+         return or
+       }(function(rr) {
+         const Wr = [];
+         for (const or of rr) {
+           const rr = Wr.at(-1);
+           void 0 !== rr && or.atMs - rr.endMs <= 5e3 ? rr.endMs = or.atMs : Wr.push({
+             startMs: or.atMs,
+             endMs: or.atMs
+           })
+         }
+         return Wr
+       }(rr), br([...Wr, ...or])).filter((rr => rr.endMs - rr.startMs >= 1e3))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L532-L533` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L538-L540) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L532-L533)

```diff
-     function Rt(tt, pt, ht) {
-       pt *= 2, ht[tt *= 2] = ht[pt], ht[tt + 1] = ht[pt + 1]
+     function sr(rr) {
+       var Wr, or, mr;
+       return rr.type === cr.d.IncrementalSnapshot ? Jr.has(null !== (or = null === (mr = rr.data) || void 0 === mr ? void 0 : mr.source) && void 0 !== or ? or : -1) : rr.type === cr.d.Custom && (null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.tag) === qr
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L536-L540` → after: `L552-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L552-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L552-L561) · [Before (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L536-L540)

```diff
-     function At(tt, pt, ht, Lt) {
-       pt *= 2, ht *= 2;
-       var Rt = Lt[tt *= 2],
-         At = Lt[tt + 1];
-       Lt[tt] = Lt[pt], Lt[tt + 1] = Lt[pt + 1], Lt[pt] = Lt[ht], Lt[pt + 1] = Lt[ht + 1], Lt[ht] = Rt, Lt[ht + 1] = At
+     function Pr(rr) {
+       var Wr, or;
+       const mr = rr.data;
+       if (rr.type !== cr.d.IncrementalSnapshot || (null === mr || void 0 === mr ? void 0 : mr.source) !== cr.e.MouseInteraction) return null;
+       const xr = yr[null !== (Wr = mr.type) && void 0 !== Wr ? Wr : -1],
+         Vr = null !== xr && void 0 !== xr ? xr : ir[null !== (or = mr.type) && void 0 !== or ? or : -1];
+       return void 0 === Vr ? null : {
+         kind: 1 === mr.pointerType ? "touch" : Vr,
+         change: void 0 === xr ? -1 : 1
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L543-L544` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L564-L566) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L543-L544)

```diff
-     function bt(tt, pt, ht, Lt, Rt) {
-       pt *= 2, Rt[tt *= 2] = Rt[pt], Rt[pt] = ht, Rt[tt + 1] = Rt[pt + 1], Rt[pt + 1] = Lt
+     function jr(rr) {
+       var Wr;
+       return rr.type === cr.d.IncrementalSnapshot && (null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.source) === cr.e.Scroll
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L548-L551` → after: `L570-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L570-L601) · [Before (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L548-L551)

```diff
-       pt *= 2;
-       var Lt = ht[tt *= 2],
-         Rt = ht[pt];
-       return !(Lt < Rt) && (Lt !== Rt || ht[tt + 1] > ht[pt + 1])
+       const mr = [],
+         xr = {},
+         Vr = (rr, Wr) => {
+           const or = xr[rr];
+           void 0 !== or && (mr.push({
+             startMs: or.sinceMs,
+             endMs: Math.min(Wr, or.sinceMs + 6e4)
+           }), delete xr[rr])
+         };
+       let Zr = 0;
+       const dr = rr => {
+         for (; Zr < or.length && or[Zr].startMs <= rr; Zr++) Vr("mouse", or[Zr].startMs), Vr("touch", or[Zr].startMs)
+       };
+       for (const Rr of rr) {
+         const rr = Wr.toEpoch(Rr.timestamp);
+         dr(rr);
+ ... (16 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L554-L556` → after: `L604-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L604-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L604-L623) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L554-L556)

```diff
-     function Gt(tt, pt, ht, Lt) {
-       var Rt = Lt[tt *= 2];
-       return Rt < pt || Rt === pt && Lt[tt + 1] < ht
+     function WW(rr, Wr) {
+       const or = [];
+       for (const Zr of rr)
+         if (Zr.type === cr.d.Custom) {
+           var mr;
+           const rr = null === (mr = Zr.data) || void 0 === mr ? void 0 : mr.tag,
+             xr = void 0 === rr ? void 0 : Tr[rr];
+           void 0 !== xr && or.push({
+             kind: xr,
+             atMs: Wr.toEpoch(Zr.timestamp)
+           })
+         } else if (Zr.type === cr.d.Plugin) {
+         var xr, Vr;
+         const rr = Zr.data;
+         "rrweb/console@1" !== (null === rr || void 0 === rr ? void 0 : rr.plugin) || "error" !== (null === (xr = rr.payload) || void 0 === xr ? void 0 : xr.level) && "assert" !== (null === (Vr = rr.payload) || void 0 === Vr ? void 0 : Vr.level) || or.push({
+           kind: "error",
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L558-L647` → after: `L625-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L625-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L625-L750) · [Before (L558-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L558-L647)

```diff
- 
-     function et(tt, kt, mt) {
-       var Tt = (kt - tt + 1) / 6 | 0,
-         Ot = tt + Tt,
-         rt = kt - Tt,
-         ft = tt + kt >> 1,
-         Kt = ft - Tt,
-         it = ft + Tt,
-         qt = Ot,
-         ot = Kt,
-         It = ft,
-         Qt = it,
-         Yt = rt,
-         Bt = tt + 1,
-         Dt = kt - 1,
-         Mt = 0;
- ... (74 more removed lines; see GitHub link above)
+     const oW = 3e6;
+     class mW {
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oW;
+         this.fetchUrls = rr, this.onUrls = Wr, this.wallNowMs = or, this.refreshableAfterMs = mr, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = or()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const rr = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         rr > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (110 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L649-L652` → after: `L752-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L752-L757) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L649-L652)

```diff
-         for (Dt = Ut; Dt < it; ++Dt) {
-           Mt = ot[Dt] + 1 << 1;
-           var jt = Qt * Dt;
-           rt[It++] = qt[jt + Yt], rt[It++] = 1 | -Mt, rt[It++] = qt[jt + Bt], rt[It++] = 1 | Mt
+       }
+       replaceUrls(rr) {
+         this.urls.reset(gW(rr));
+         for (const Wr of this.chunks) {
+           const or = rr.find((rr => rr.startMs === Wr.chunk.startMs && rr.endMs === Wr.chunk.endMs));
+           void 0 !== or && (Wr.chunk = or, "failed" === Wr.status && (Wr.status = "idle"))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L654-L664` → after: `L759-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L759-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L759-L786) · [Before (L654-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L654-L664)

```diff
-         var lt = It >>> 1;
-         At(rt, lt);
-         var Xt = 0,
-           st = 0,
-           dt = 0;
-         for (Dt = 0; Dt < lt; ++Dt) {
-           var Wt = 0 | rt[2 * Dt + 1],
-             ut = 1 & Wt;
-           if (Dt < lt - 1 && Wt >> 1 === rt[2 * Dt + 3] >> 1 && (ut = 2, Dt += 1), Wt < 0) {
-             for (var Pt = -(Wt >> 1) - 1, gt = 0; gt < dt; ++gt) {
-               if (void 0 !== (Ft = pt(Tt[gt], Pt))) return Ft
+       }
+       destroy() {
+         this.destroyed = !0, this.urls.destroy()
+       }
+       getUrl(rr) {
+         var Wr;
+         if (void 0 === rr.sequence) return null !== (Wr = rr.url) && void 0 !== Wr ? Wr : null;
+         const or = this.urls.get(rr.sequence);
+         return "string" === typeof or ? null : or.url
+       }
+       startLoad(rr, Wr, or) {
+         rr.status = "loading", rr.attempts++, this.loading++, or(Wr).then((Wr => {
+           this.destroyed || (rr.status = "loaded", rr.telemetry = Wr, this.merge(), this.onLoaded())
+         })).catch((Wr => {
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${rr.chunk.startMs}-${rr.chunk.endMs}.`, Wr), rr.status = rr.attempts < 2 ? "idle" : "failed", this.onFailed())
+         })).finally((() => {
+ ... (12 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L666-L678` → after: `L788-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L788-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L788-L792) · [Before (L666-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L666-L678)

```diff
-             if (0 !== ut)
-               for (gt = 0; gt < Xt; ++gt) {
-                 if (void 0 !== (Ft = pt(Gt[gt], Pt))) return Ft
-               }
-             if (1 !== ut)
-               for (gt = 0; gt < st; ++gt) {
-                 var Ft;
-                 if (void 0 !== (Ft = pt(kt[gt], Pt))) return Ft
-               }
-             0 === ut ? Kt(Gt, et, Xt++, Pt) : 1 === ut ? Kt(kt, mt, st++, Pt) : 2 === ut && Kt(Tt, Ot, dt++, Pt)
-           } else {
-             Pt = (Wt >> 1) - 1;
-             0 === ut ? ft(Gt, et, Xt--, Pt) : 1 === ut ? ft(kt, mt, st--, Pt) : 2 === ut && ft(Tt, Ot, dt--, Pt)
+             const xr = dW(mr.telemetry, mr.chunk);
+             void 0 !== rr && or && mr.chunk.startMs <= rr.endMs + 1e3 ? (rr.telemetry.push(xr), rr.endMs = mr.chunk.endMs) : (Wr.push({
+               telemetry: [xr],
+               endMs: mr.chunk.endMs
+             }), or = !0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L680-L761` → after: `L794-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L794-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L794-L804) · [Before (L680-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L680-L761)

```diff
-         }
-       },
-       scanBipartite: function(tt, pt, ht, Lt, Rt, Ut, kt, mt, Tt, Ot, it, qt) {
-         var ot = 0,
-           It = 2 * tt,
-           Qt = pt,
-           Yt = pt + tt,
-           Bt = 1,
-           Dt = 1;
-         Lt ? Dt = bt : Bt = bt;
-         for (var Mt = Rt; Mt < Ut; ++Mt) {
-           var Ct = Mt + Bt,
-             jt = It * Mt;
-           rt[ot++] = kt[jt + Qt], rt[ot++] = -Ct, rt[ot++] = kt[jt + Yt], rt[ot++] = Ct
-         }
-         for (Mt = Tt; Mt < Ot; ++Mt) {
- ... (66 more removed lines; see GitHub link above)
+           return Wr.map((rr => ({
+             telemetry: RW(ZW(rr.telemetry), rr.endMs),
+             endMs: rr.endMs
+           })))
+         }(this.chunks);
+         this.merged = ZW(rr.map((rr => rr.telemetry))), this.hidden = rr.flatMap((rr => function(rr, Wr) {
+           const or = [];
+           let mr = null;
+           for (const {
+               atMs: xr,
+               event: Vr
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L763-L770` → after: `L806-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L806-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L806-L814) · [Before (L763-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L763-L770)

```diff
-           } else {
-             for (It = Mt - bt, st = Dt - 1; st >= 0; --st)
-               if (Gt[st] === It) {
-                 for (Pt = st + 1; Pt < Dt; ++Pt) Gt[Pt - 1] = Gt[Pt];
-                 break
-               }-- Dt
-           }
-         }
+             of rr.events) "hidden" === Vr && null === mr ? mr = xr : "visible" === Vr && null !== mr && (or.push({
+             startMs: mr,
+             endMs: xr
+           }), mr = null);
+           return null !== mr && or.push({
+             startMs: mr,
+             endMs: Wr
+           }), br(or)
+         }(rr.telemetry, rr.endMs)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L792-L805` → after: `L818-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L818-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L818-L826) · [Before (L792-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L792-L805)

```diff
-     function Kt(tt, pt, ht, Lt) {
-       tt[ht] = Lt, pt[Lt] = ht
-     }
-   },
-   42500: tt => {
-     function pt(tt, ht, Lt) {
-       var Rt = 0 | tt[Lt];
-       if (Rt <= 0) return [];
-       var At, bt = new Array(Rt);
-       if (Lt === tt.length - 1)
-         for (At = 0; At < Rt; ++At) bt[At] = ht;
-       else
-         for (At = 0; At < Rt; ++At) bt[At] = pt(tt, ht, Lt + 1);
-       return bt
+     function ZW(rr) {
+       return {
+         inputRecorded: rr.some((rr => rr.keys.length > 0)),
+         frames: rr.flatMap((rr => rr.frames)),
+         states: rr.flatMap((rr => rr.states)),
+         events: rr.flatMap((rr => rr.events)),
+         actions: rr.flatMap((rr => rr.actions)),
+         keys: rr.flatMap((rr => rr.keys))
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L837-L843` → after: `L829-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L829-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L829-L838) · [Before (L837-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L837-L843)

```diff
-       function Gt(tt, ht) {
-         var Lt = pt[ht],
-           At = Rt[ht],
-           bt = At.hash[tt];
-         bt && (At.remove(tt), Lt.tV && (Lt.multi ? (bt.forEach((pt => {
-           pt && Lt.tV(tt, pt)
-         })), bt.length = 0) : Lt.tV(tt, bt)), Ut.removals.push(At), et())
+     function dW(rr, Wr) {
+       const {
+         actions: or
+       } = rr;
+       return !rr.inputRecorded || or.length > 0 && or[0].atMs <= Wr.startMs + 1 ? rr : {
+         ...rr,
+         actions: [{
+           atMs: Wr.startMs,
+           bits: 0
+         }, ...or]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L846-L847` → after: `L842-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L842-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L842-L849) · [Before (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L846-L847)

```diff
-       function et() {
-         Ut.timeout || (Ut.timeout = !0, setTimeout(kt, 1))
+     function RW(rr, Wr) {
+       const or = rr.actions.at(-1);
+       return void 0 === or || 0 === or.bits ? rr : {
+         ...rr,
+         actions: [...rr.actions, {
+           atMs: Wr,
+           bits: 0
+         }]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L850-L852` → after: `L853-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L853-L864) · [Before (L850-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L850-L852)

```diff
-       function kt() {
-         Ut.timeout = !1, mt()
-       }
+     function gW(rr) {
+       return rr.flatMap((rr => {
+         let {
+           sequence: Wr,
+           url: or
+         } = rr;
+         return void 0 === Wr || void 0 === or ? [] : [{
+           sequence: Wr,
+           url: or
+         }]
+       }))
+     }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L854-L863` → after: `L866-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L866-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L866-L927) · [Before (L854-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L854-L863)

```diff
-       function mt() {
-         Ut.multiComps.length && function(tt) {
-           for (var pt = 0; pt < tt.length; pt++) {
-             var {
-               entID: ht,
-               data: Lt
-             } = tt[pt], Rt = Lt.hash[ht];
-             if (Rt) {
-               for (var At = 0; At < Rt.length; At++) Rt[At] || (Rt.splice(At, 1), At--);
-               0 === Rt.length && (Lt.remove(ht), Ut.removals.push(Lt))
+     function XW(rr, Wr) {
+       return rr < Wr.startMs ? Wr.startMs - rr : rr > Wr.endMs ? 2 * (rr - Wr.endMs) : 0
+     }
+     class nW {
+       constructor(rr, Wr, or, mr) {
+         this.data = rr, this.domClock = Wr, this.timeline = or, this.options = mr, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new VW(rr.telemetryChunks, mr.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), mr.onTelemetryFailed, mr.telemetryUrls), this.rebuild()
+       }
+       get markers() {
+         return this.markerList
+       }
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+       get videoGaps() {
+ ... (46 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L866-L1001` → after: `L930-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L930-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L930-L960) · [Before (L866-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L866-L1001)

```diff
-           tt.length = 0
-         }(Ut.multiComps), Ut.removals.length && function(tt) {
-           for (var pt = 0; pt < tt.length; pt++) {
-             tt[pt].flush()
-           }
-           tt.length = 0
-         }(Ut.removals)
-       }
-       this.gf = Rt, this._systems = At, this._renderSystems = bt, this.ztt = function(pt) {
-         var Lt = ht++;
-         return Array.isArray(pt) && pt.forEach((pt => tt.Y5(Lt, pt))), Lt
-       }, this.deleteEntity = function(pt) {
-         return Object.keys(Rt).forEach((tt => {
-           Rt[tt].hash[pt] && Gt(pt, tt)
-         })), tt
-       }, this.fAt = function(tt) {
- ... (120 more removed lines; see GitHub link above)
+           return br(xr).filter((rr => rr.endMs - rr.startMs >= mr))
+         }(this.activity.zS, Wr, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(rr) {
+           const {
+             timeline: Wr
+           } = rr;
+           return [...WW(rr.domEvents, rr.domClock), ...rr.telemetry.events.filter((rr => {
+             let {
+               event: Wr
+             } = rr;
+             return "contextLost" === Wr
+           })).map((rr => {
+             let {
+               atMs: Wr
+             } = rr;
+             return {
+               kind: "graphicsCrash",
+ ... (15 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1004` → after: `L963-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L963-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L963-L967) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1004)

```diff
-     tt.exports = class {
+ 
+     function SW(rr) {
+       return Wr => rr >= Wr.startMs && rr < Wr.endMs
+     }
+     class EW {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1006-L1016` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L969-L978) · [Before (L1006-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1006-L1016)

```diff
-         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
-       }
-       add(tt, pt) {
-         if ("number" === typeof this._map[tt]) {
-           var ht = this._map[tt];
-           this.hash[tt] = pt, this.list[ht] = pt, this._idList[ht] = tt
-         } else this._map[tt] = this.list.length, this.hash[tt] = pt, this.list.push(pt), this._idList.push(tt)
-       }
-       remove(tt) {
-         var pt = this._map[tt];
-         this.hash[tt] = null, this.list[pt] = null, this._pendingRemovals.push(tt)
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (rr, Wr, or) => {
+             let {
+               replayer: mr
+             } = or;
+             this.record(rr), Wr && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(mr)
+             })))
+           }
+         }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1018-L1019` → after: `L980-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L980-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L980-L992) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1018-L1019)

```diff
-       dispose() {
-         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
+       settle(rr) {
+         const Wr = rr.iframe.contentDocument;
+         if (null === Wr || void 0 === Wr || !Wr.documentElement.classList.contains("rrweb-paused")) return;
+         const or = rr.getMetaData().startTime + rr.getCurrentTime();
+         ! function(rr, Wr, or, mr) {
+           for (const xr of rr) {
+             const rr = xr.effect,
+               Vr = or.get(Wr.getId(rr.target)),
+               Zr = void 0 === Vr ? 1 / 0 : mr - Vr,
+               dr = Math.min(Math.max(Zr, Number(xr.currentTime)), Number(rr.getComputedTiming().endTime));
+             Number.isFinite(dr) && (xr.currentTime = dr)
+           }
+         }(Wr.getAnimations(), rr.getMirror(), this.addedAt, or)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1021-L1024` → after: `L994-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L994-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L994-L1004) · [Before (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1021-L1024)

```diff
-       flush() {
-         for (var tt = 0; tt < this._pendingRemovals.length; tt++) {
-           var ht = this._pendingRemovals[tt];
-           null === this.hash[ht] && pt(this, ht)
+       record(rr) {
+         if (rr.type === cr.d.FullSnapshot) this.addedAt.clear();
+         else if (rr.type === cr.d.IncrementalSnapshot && rr.data.source === cr.e.Mutation) {
+           for (const {
+               id: Wr
+             }
+             of rr.data.removes) this.addedAt.delete(Wr);
+           for (const {
+               node: Wr
+             }
+             of rr.data.adds) this.addedAt.set(Wr.id, rr.timestamp)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1026-L1069` → after: `L1006-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1006-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1006-L1018) · [Before (L1026-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1026-L1069)

```diff
-         this._pendingRemovals.length = 0
-       }
-     }
-   },
-   42260: (tt, pt, ht) => {
-     tt = ht.nmd(tt);
-     var Lt = "__lodash_hash_undefined__",
-       Rt = 9007199254740991,
-       At = "[object Arguments]",
-       bt = "[object Boolean]",
-       Ut = "[object Date]",
-       Gt = "[object Function]",
-       et = "[object GeneratorFunction]",
-       kt = "[object Map]",
-       mt = "[object Number]",
-       Tt = "[object Object]",
- ... (28 more removed lines; see GitHub link above)
+       }
+     }
+     const BW = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
+       NW = new Set(["srcset", "imagesrcset"]),
+       UW = new Set(["to", "from", "by", "values"]),
+       zW = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
+       DW = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
+       pW = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
+       KW = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
+       LW = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
+       lW = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
+       QW = /^data:image\/(?!svg)/i,
+       FW = "about:invalid";
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1072` → after: `L1021-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1021-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1021-L1033) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1072)

```diff
-       return tt.set(pt[0], pt[1]), tt
+       let {
+         hosts: or
+       } = Wr, mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const xr = rr.trim();
+       if (/[\\\u0000-\u001f]/.test(xr)) return !1;
+       if (!lW.test(xr)) return !0;
+       let Vr;
+       try {
+         Vr = new URL(xr.startsWith("//") ? `https:${xr}` : xr)
+       } catch {
+         return !1
+       }
+       return "data:" === Vr.protocol ? mr ? "text/css" !== xr.slice(5).split(/[,;]/)[0].trim().toLowerCase() : QW.test(xr) : "blob:" === Vr.protocol || ("http:" === Vr.protocol || "https:" === Vr.protocol) && or.some((rr => Vr.hostname === rr || Vr.hostname.endsWith(`.${rr}`)))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1076` → after: `L1037-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1037-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1037-L1042) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1076)

```diff
-       return tt.add(pt), tt
+       return rr.replace(DW, (function(rr) {
+         for (var or = arguments.length, mr = new Array(or > 1 ? or - 1 : 0), xr = 1; xr < or; xr++) mr[xr - 1] = arguments[xr];
+         if (aW(mr.slice(0, 7).find((rr => "string" === typeof rr)), Wr, !0)) return rr;
+         const Vr = rr.slice(0, 4).toLowerCase();
+         return "url(" === Vr ? `url("${FW}")` : "@imp" === Vr ? `@import "${FW}"` : `"${FW}"`
+       }))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1079-L1083` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1045-L1046) · [Before (L1079-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1079-L1083)

```diff
-     function wt(tt, pt, ht, Lt) {
-       var Rt = -1,
-         At = tt ? tt.length : 0;
-       for (Lt && At && (ht = tt[++Rt]); ++Rt < At;) ht = pt(ht, tt[Rt], Rt, tt);
-       return ht
+     function AW(rr) {
+       return LW.test(rr.replace(DW, '""'))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1087-L1090` → after: `L1050-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1050-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1050-L1061) · [Before (L1087-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1087-L1090)

```diff
-       var pt = !1;
-       if (null != tt && "function" != typeof tt.toString) try {
-         pt = !!(tt + "")
-       } catch (ht) {}
+       let Wr = "between";
+       for (let or = 0; or < rr.length; or++) {
+         const mr = rr[or];
+         if ("/" === mr && "*" === rr[or + 1]) {
+           if (or = rr.indexOf("*/", or + 2), -1 === or) return "open";
+           or++, Wr = "between"
+         } else if ('"' === mr || "'" === mr) {
+           for (or++; or < rr.length && rr[or] !== mr && !/[\n\r\f]/.test(rr[or]); or++) "\\" === rr[or] && or++;
+           if (or >= rr.length) return "open";
+           Wr = "token"
+         } else "\\" === mr ? (or++, Wr = "token") : ";" === mr || "{" === mr || "}" === mr ? Wr = "between" : /\s/.test(mr) || (Wr = "token")
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1094-L1099` → after: `L1065-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1065-L1072) · [Before (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1094-L1099)

```diff
-     function Ht(tt) {
-       var pt = -1,
-         ht = Array(tt.size);
-       return tt.forEach((function(tt, Lt) {
-         ht[++pt] = [Lt, tt]
-       })), ht
+     function wW(rr, Wr) {
+       const or = CW(rr, Wr);
+       if (AW(or) || "open" === fW(or)) return "";
+       if (!or.includes("\\")) return or;
+       const mr = function(rr) {
+         return rr.replace(KW, ((rr, Wr, or) => void 0 !== Wr ? String.fromCodePoint(Math.min(parseInt(Wr, 16), 1114111)) : null !== or && void 0 !== or ? or : ""))
+       }(or);
+       return CW(mr, Wr) !== mr || AW(mr) ? "" : or
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1103-L1105` → after: `L1076-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1076-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1076-L1077) · [Before (L1103-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1103-L1105)

```diff
-       return function(ht) {
-         return tt(pt(ht))
-       }
+       const or = pW.test(rr) ? wW(rr, Wr) : rr;
+       return or.split("/* rr_split */").every((rr => "between" === fW(rr))) ? or : ""
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1108-L1156` → after: `L1080-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1080-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1080-L1108) · [Before (L1108-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1108-L1156)

```diff
-     function ct(tt) {
-       var pt = -1,
-         ht = Array(tt.size);
-       return tt.forEach((function(tt) {
-         ht[++pt] = tt
-       })), ht
-     }
-     var zt = Array.prototype,
-       Et = Function.prototype,
-       St = Object.prototype,
-       Jt = Ft["__core-js_shared__"],
-       tp = function() {
-         var tt = /[^.]+$/.exec(Jt && Jt.keys && Jt.keys.IE_PROTO || "");
-         return tt ? "Symbol(src)_1." + tt : ""
-       }(),
-       pp = Et.toString,
- ... (33 more removed lines; see GitHub link above)
+     function kW(rr, Wr, or) {
+       if ("string" === typeof Wr) {
+         const mr = rr.toLowerCase();
+         if (zW.has(mr)) return null;
+         if (NW.has(mr)) return function(rr, Wr) {
+           return rr.split(",").every((rr => {
+             const or = rr.trim().split(/\s+/)[0];
+             return void 0 === or || "" === or || aW(or, Wr)
+           }))
+         }(Wr, or) ? Wr : null;
+         if (UW.has(mr)) {
+           return Wr.split(";").every((rr => aW(rr, or))) ? kW("", Wr, or) : null
+         }
+         return BW.has(mr) ? aW(Wr, or) ? Wr : null : "_csstext" === mr ? OW(Wr, or) : pW.test(Wr) ? wW(Wr, or) : Wr
+       }
+       if (Array.isArray(Wr)) return Wr.map((rr => kW("", rr, or)));
+ ... (13 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1160-L1165` → after: `L1113-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1113-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1113-L1124) · [Before (L1160-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1160-L1165)

```diff
-     function Xp(tt) {
-       var pt = -1,
-         ht = tt ? tt.length : 0;
-       for (this.clear(); ++pt < ht;) {
-         var Lt = tt[pt];
-         this.set(Lt[0], Lt[1])
+     function hW(rr, Wr) {
+       const or = (rr, mr) => {
+         if (null === rr || "object" !== typeof rr) return;
+         const xr = rr;
+         if (Wr(xr, mr), Array.isArray(xr.childNodes))
+           for (const Wr of xr.childNodes) or(Wr, xr.id)
+       };
+       for (const mr of rr) {
+         const rr = mr.data;
+         if (mr.type === cr.d.FullSnapshot) or(null === rr || void 0 === rr ? void 0 : rr.node, null);
+         else if (mr.type === cr.d.IncrementalSnapshot && Array.isArray(null === rr || void 0 === rr ? void 0 : rr.adds))
+           for (const Wr of rr.adds) or(null === Wr || void 0 === Wr ? void 0 : Wr.node, null === Wr || void 0 === Wr ? void 0 : Wr.parentId)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1170-L1175` → after: `L1129-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1129-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1129-L1147) · [Before (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1170-L1175)

```diff
-       var pt = -1,
-         ht = tt ? tt.length : 0;
-       for (this.clear(); ++pt < ht;) {
-         var Lt = tt[pt];
-         this.set(Lt[0], Lt[1])
-       }
+       const Wr = new Set,
+         or = [];
+       hW(rr, ((rr, mr) => {
+         let {
+           id: xr,
+           tagName: Vr
+         } = rr;
+         "number" === typeof xr && ("string" === typeof Vr && "style" === Vr.toLowerCase() && Wr.add(xr), or.push({
+           id: xr,
+           parentId: mr
+         }))
+       }));
+       const mr = new Set;
+       for (const {
+           id: xr,
+           parentId: Vr
+ ... (3 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1179` → after: `L1177-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1177-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1177-L1180) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1179)

```diff
-       this.__data__ = new Xp(tt)
+       const Wr = rr.attributes,
+         or = null === Wr || void 0 === Wr ? void 0 : Wr.rel,
+         mr = null === Wr || void 0 === Wr ? void 0 : Wr.href;
+       return "link" === rr.tagName && "string" === typeof or && or.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof mr ? mr : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1182-L1195` → after: `L1183-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1183-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1183-L1199) · [Before (L1182-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1182-L1195)

```diff
-     function Wp(tt, pt) {
-       var ht = ap(tt) || function(tt) {
-           return function(tt) {
-             return function(tt) {
-               return !!tt && "object" == typeof tt
-             }(tt) && Ep(tt)
-           }(tt) && hp.call(tt, "callee") && (!kp.call(tt, "callee") || Lp.call(tt) == At)
-         }(tt) ? function(tt, pt) {
-           for (var ht = -1, Lt = Array(tt); ++ht < tt;) Lt[ht] = pt(ht);
-           return Lt
-         }(tt.length, String) : [],
-         Lt = ht.length,
-         Rt = !!Lt;
-       for (var bt in tt) !pt && !hp.call(tt, bt) || Rt && ("length" == bt || Hp(bt, Lt)) || ht.push(bt);
+     function HW(rr) {
+       const Wr = new Map;
+       hW(rr, (rr => {
+         const or = qW(rr);
+         null !== or && Wr.set(rr.id, or)
+       }));
+       const or = new Map;
+       for (const xr of rr) {
+         const rr = xr.data;
+         if (xr.type === cr.d.IncrementalSnapshot && (null === rr || void 0 === rr ? void 0 : rr.source) === cr.e.Mutation)
+           for (const xr of null !== (mr = rr.attributes) && void 0 !== mr ? mr : []) {
+             var mr;
+             const rr = xr.attributes._cssText,
+               Vr = Wr.get(xr.id);
+             "string" !== typeof rr || void 0 === Vr || or.has(Vr) || or.set(Vr, rr)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1200-L1201` → after: `L1204-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1204-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1204-L1252) · [Before (L1200-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1200-L1201)

```diff
-       var Lt = tt[pt];
-       hp.call(tt, pt) && zp(Lt, ht) && (void 0 !== ht || pt in tt) || (tt[pt] = ht)
+       var mr;
+       if ("string" === typeof rr) {
+         if (!Wr) return rr;
+         const mr = function(rr) {
+           return rr.replace(MW, "$1-webkit-mask-clip: $3; $2")
+         }(rr);
+         return null === or.pointer ? mr : function(rr, Wr) {
+           return rr.replace(IW, (rr => rr.replace(vW, ((rr, or, mr) => {
+             const xr = or.toLowerCase(),
+               Vr = bW[Wr][xr];
+             if (void 0 === mr) return "none" === Vr ? eW : tW;
+             const Zr = mr.toLowerCase();
+             return GW[xr].includes(Zr) ? Zr === Vr ? tW : eW : rr
+           }))))
+         }(mr, or.pointer)
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1203-L1207` → after: `L1254-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1254-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1254-L1347) · [Before (L1203-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1203-L1207)

```diff
- 
-     function gp(tt, pt) {
-       for (var ht = tt.length; ht--;)
-         if (zp(tt[ht][0], pt)) return ht;
-       return -1
+     const TW = "brv-styles",
+       YW = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       sW = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class yW {
+       static create(rr, Wr, or, mr, xr, Vr, Zr, dr) {
+         if (!Wr.some((rr => rr.type === cr.d.FullSnapshot))) return null;
+         const Rr = function(rr, Wr) {
+           const or = {
+             sheets: HW(rr),
+             styleTextIds: cW(rr),
+             pointer: Wr
+           };
+           return rr.map((rr => {
+             if (rr.type !== cr.d.FullSnapshot && rr.type !== cr.d.IncrementalSnapshot) return rr;
+             const Wr = uW(rr.data, !1, or);
+             return Wr === rr.data ? rr : {
+ ... (78 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1209-L1293` → after: `L1349-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1349-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1349-L1391) · [Before (L1209-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1209-L1293)

```diff
- 
-     function Fp(tt, pt, ht, Lt, Rt, Ot, qt) {
-       var dt;
-       if (Lt && (dt = Ot ? Lt(tt, Rt, Ot, qt) : Lt(tt)), void 0 !== dt) return dt;
-       if (!th(tt)) return tt;
-       var Wt = ap(tt);
-       if (Wt) {
-         if (dt = function(tt) {
-             var pt = tt.length,
-               ht = tt.constructor(pt);
-             pt && "string" == typeof tt[0] && hp.call(tt, "index") && (ht.index = tt.index, ht.input = tt.input);
-             return ht
-           }(tt), !pt) return function(tt, pt) {
-           var ht = -1,
-             Lt = tt.length;
-           pt || (pt = Array(Lt));
- ... (69 more removed lines; see GitHub link above)
+     const iW = {
+       width: 1280,
+       height: 720
+     };
+     class PW {
+       constructor(rr, Wr) {
+         this.root = rr, this.onViewportChanged = Wr, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", rr.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(rr)
+       }
+       setViewport(rr) {
+         var Wr;
+         null === rr || rr.width <= 0 || rr.height <= 0 || rr.width === (null === (Wr = this.viewport) || void 0 === Wr ? void 0 : Wr.width) && rr.height === this.viewport.height || (this.viewport = rr, this.element.style.width = `${rr.width}px`, this.element.style.height = `${rr. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (27 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1295-L1297` → after: `L1393-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1393-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1393-L1405) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1295-L1297)

```diff
-             var At
-           }(tt, Pt, Fp, pt)
-         }
+           }(rr)) && void 0 !== Wr ? Wr : []
+         })))
+       }
+       get(rr) {
+         return this.urls.get(rr)
+       }
+       update(rr, Wr, or) {
+         this.urls.request(function(rr, Wr, or, mr) {
+           return rr.filter((rr => rr.endMs > Wr && rr.startMs < Wr + or && mr(rr.sequence))).map((rr => rr.sequence))
+         }(rr, Wr, 12e4 * Math.max(1, or), (rr => this.urls.needs(rr))))
+       }
+       destroy() {
+         this.urls.destroy()
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1317-L1320` → after: `L1408-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1408-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1408-L1424) · [Before (L1317-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1317-L1320)

```diff
- 
-     function np(tt) {
-       return !(!th(tt) || (pt = tt, tp && tp in pt)) && (Jp(tt) || xt(tt) ? Rp : dt).test(cp(tt));
-       var pt
+     async function ro(rr, Wr, or) {
+       const mr = [];
+       let xr = rr.length,
+         Vr = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, rr.length)
+       }, (() => (async () => {
+         for (; Vr < xr;) {
+           const dr = Vr++;
+           try {
+             mr[dr] = await Wr(rr[dr], or)
+           } catch (Zr) {
+             if (or.aborted) throw Zr;
+             console.warn(`Replay video part ${dr} failed to load; playing the parts before it.`, Zr), xr = Math.min(xr, dr)
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1324-L1325` → after: `L1428-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1428-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1428-L1459) · [Before (L1324-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1324-L1325)

```diff
-       var pt = new tt.constructor(tt.byteLength);
-       return new Up(pt).set(new Up(tt)), pt
+       const Wr = [];
+       let or = 0;
+       for (const Xr of rr) Wr.push(or), or += Xr.byteLength;
+       let mr = 0;
+       const xr = or => {
+           for (; Wr[mr] > or;) mr--;
+           for (; mr + 1 < Wr.length && Wr[mr + 1] <= or;) mr++;
+           return rr[mr][or - Wr[mr]]
+         },
+         Vr = rr => xr(rr) * 2 ** 24 + 65536 * xr(rr + 1) + 256 * xr(rr + 2) + xr(rr + 3);
+       let Zr = 0,
+         dr = !1,
+         Rr = !1,
+         gr = 0;
+       for (; Zr + 8 <= or;) {
+         const rr = String.fromCharCode(xr(Zr + 4), xr(Zr + 5), xr(Zr + 6), xr(Zr + 7));
+ ... (16 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1327-L1333` → after: `L1461-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1461-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1461-L1492) · [Before (L1327-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1327-L1333)

```diff
- 
-     function Zp(tt, pt, ht, Lt) {
-       ht || (ht = {});
-       for (var Rt = -1, At = pt.length; ++Rt < At;) {
-         var bt = pt[Rt],
-           Ut = Lt ? Lt(ht[bt], tt[bt], bt, ht, tt) : void 0;
-         Pp(ht, bt, void 0 === Ut ? tt[bt] : Ut)
+     class mo {
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oo,
+           Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         this.fetchPart = rr, this.capacity = Wr, this.blobs = new Map
+       }
+       get(rr, Wr) {
+         const or = xo(rr, Wr),
+           mr = this.blobs.get(or);
+         return void 0 === mr ? null : (this.remember(or, mr), mr)
+       }
+       async load(rr, Wr, or) {
+         const mr = await ro(Wr, this.fetchPart, or),
+           xr = function(rr) {
+             const Wr = rr.map((rr => new Uint8Array(rr))),
+               or = Wo(Wr);
+ ... (16 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1347-L1428` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1497) · [Before (L1347-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1347-L1428)

```diff
-       var ht = function(tt, pt) {
-         return null == tt ? void 0 : tt[pt]
-       }(tt, pt);
-       return np(ht) ? ht : void 0
-     }
-     lp.prototype.clear = function() {
-       this.__data__ = Ip ? Ip(null) : {}
-     }, lp.prototype.delete = function(tt) {
-       return this.has(tt) && delete this.__data__[tt]
-     }, lp.prototype.get = function(tt) {
-       var pt = this.__data__;
-       if (Ip) {
-         var ht = pt[tt];
-         return ht === Lt ? void 0 : ht
-       }
-       return hp.call(pt, tt) ? pt[tt] : void 0
- ... (66 more removed lines; see GitHub link above)
+       return `${rr}/${Wr}`
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1432-L1440` → after: `L1501-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1501-L1510) · [Before (L1432-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1432-L1440)

```diff
-       if (null != tt) {
-         try {
-           return pp.call(tt)
-         } catch (pt) {}
-         try {
-           return tt + ""
-         } catch (pt) {}
-       }
-       return ""
+       const Wr = function(rr) {
+         return rr.map(((Wr, or) => {
+           const mr = rr[or + 1];
+           return void 0 === mr ? Wr.endMs : Math.min(Wr.endMs, mr.startMs)
+         }))
+       }(rr);
+       return rr.map(((rr, or) => ({
+         ...rr,
+         endMs: Wr[or]
+       }))).filter((rr => rr.endMs > rr.startMs))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1444-L1459` → after: `L1514-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1514-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1514-L1523) · [Before (L1444-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1444-L1459)

```diff
-       return tt === pt || tt !== tt && pt !== pt
-     }(fp && xp(new fp(new ArrayBuffer(1))) != It || Kp && xp(new Kp) != kt || ip && xp(ip.resolve()) != Ot || qp && xp(new qp) != ft || op && xp(new op) != qt) && (xp = function(tt) {
-       var pt = Lp.call(tt),
-         ht = pt == Tt ? tt.constructor : void 0,
-         Lt = ht ? cp(ht) : void 0;
-       if (Lt) switch (Lt) {
-         case Qp:
-           return It;
-         case Yp:
-           return kt;
-         case Bp:
-           return Ot;
-         case Dp:
-           return ft;
-         case Mp:
-           return qt
+       let or = 0,
+         mr = rr.length - 1;
+       for (; or <= mr;) {
+         const xr = or + mr >> 1,
+           Vr = rr[xr];
+         if (Wr < Vr.startMs) mr = xr - 1;
+         else {
+           if (!(Wr >= Vr.endMs)) return Vr;
+           or = xr + 1
+         }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1461-L1468` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1525) · [Before (L1461-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1461-L1468)

```diff
-       return pt
-     });
-     var ap = Array.isArray;
- 
-     function Ep(tt) {
-       return null != tt && function(tt) {
-         return "number" == typeof tt && tt > -1 && tt % 1 == 0 && tt <= Rt
-       }(tt.length) && !Jp(tt)
+       return null
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1474-L1476` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1528-L1529) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1474-L1476)

```diff
-     function Jp(tt) {
-       var pt = th(tt) ? Lp.call(tt) : "";
-       return pt == Gt || pt == et
+     function Ro(rr, Wr) {
+       return (Wr - rr.startMs) / 1e3
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1480-L1481` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1533) · [Before (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1480-L1481)

```diff
-       var pt = typeof tt;
-       return !!tt && ("object" == pt || "function" == pt)
+       return Math.max(.4, .1 * rr)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1485-L1493` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1537) · [Before (L1485-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1485-L1493)

```diff
-       return Ep(tt) ? Wp(tt) : function(tt) {
-         if (!Vp(tt)) return rp(tt);
-         var pt = [];
-         for (var ht in Object(tt)) hp.call(tt, ht) && "constructor" != ht && pt.push(ht);
-         return pt
-       }(tt)
-     }
-     tt.exports = function(tt) {
-       return Fp(tt, !0, !0)
+       return Math.max(.0625, Math.min(16, rr))
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1495-L1503` → after: `L1539-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1539-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1539-L1559) · [Before (L1495-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1495-L1503)

```diff
-   },
-   42656: tt => {
-     function pt(tt, pt, ht) {
-       for (var Lt = tt.length, Rt = -1 / 0, At = 1 / 0, bt = 0; bt < Lt; bt++) {
-         var Ut = (ht[0][bt] - tt[bt]) / pt[bt],
-           Gt = (ht[1][bt] - tt[bt]) / pt[bt];
-         if (Ut > Gt) {
-           var et = Ut;
-           Ut = Gt, Gt = et
+     class no {
+       constructor(rr, Wr, or, mr, xr, Vr, Zr) {
+         this.still = Wr, this.clock = or, this.frameDurationS = mr, this.wallNowMs = xr, this.onLoadFailed = Zr, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new mo, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Vo(rr), this.segmentUrls = new jW(Vr), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+         return null !== this.shown || this.stillShown
+       }
+       getVideoSizeAt(rr) {
+ ... (5 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1508-L1515` → after: `L1562-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1562-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1562-L1590) · [Before (L1508-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1508-L1515)

```diff
-       return Rt > At ? 1 / 0 : Rt
-     }
-     tt.exports = function(tt, ht, Lt, Rt) {
-       var At = pt(ht, Lt, Rt);
-       if (At === 1 / 0) tt = null;
-       else {
-         tt = tt || [];
-         for (var bt = 0; bt < ht.length; bt++) tt[bt] = ht[bt] + Lt[bt] * At
+       failedAt(rr) {
+         const Wr = Zo(this.segments, rr);
+         return null !== Wr && this.failed.has(Wr.sequence)
+       }
+       replaceSegments(rr, Wr) {
+         for (const or of this.slots.values()) this.release(or);
+         this.slots.clear(), this.failed.clear(), this.segments = Vo(rr), this.segmentUrls.reset(this.segments), this.still = Wr
+       }
+       update(rr) {
+         var Wr, or;
+         this.segmentUrls.update(this.segments, rr, this.clock.speed);
+         const mr = Zo(this.segments, rr),
+           xr = function(rr, Wr) {
+             const or = rr.find((rr => rr.startMs > Wr));
+             return void 0 === or ? null : or.startMs - Wr <= ("parts" in or ? 15e3 : 8e3) ? or : null
+           }(this.segments, rr);
+ ... (13 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1517-L1526` → after: `L1592-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1592-L1606) · [Before (L1517-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1517-L1526)

```diff
-       return tt
-     }, tt.exports.LO = pt
-   },
-   41927: (tt, pt, ht) => {
-     var Lt = ht(41933);
- 
-     function Rt(tt) {
-       for (var pt, ht, Rt = 0, At = tt.length, bt = 0; bt < tt.length;) {
-         for (pt = tt[bt], ht = 0; bt < At && tt[bt] === pt;) ++bt, ++ht;
-         Rt += Lt.log2(ht) / 7 | 0, Rt += Lt.log2(pt >>> 0) / 7 | 0, Rt += 2
+       getSyncStats() {
+         const {
+           frames: rr,
+           sumAbsDriftMs: Wr,
+           maxAbsDriftMs: or,
+           withinOneFrame: mr,
+           seeks: xr
+         } = this.stats;
+         return {
+           frames: rr,
+           meanAbsDriftMs: 0 === rr ? 0 : Wr / rr,
+           maxAbsDriftMs: or,
+           withinOneFrame: 0 === rr ? 1 : mr / rr,
+           seeks: xr
+         }
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1528-L1538` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1608-L1615) · [Before (L1528-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1528-L1538)

```diff
-       return Rt
-     }
-     pt.size = Rt, pt.encode = function(tt, pt) {
-       pt || (pt = new Uint8Array(Rt(tt)));
-       for (var ht, Lt, At = 0, bt = pt.length, Ut = 0; Ut < tt.length;) {
-         for (ht = tt[Ut], Lt = 0; Ut < tt.length && tt[Ut] === ht;) ++Ut, ++Lt;
-         for (; At < bt && Lt >= 128;) pt[At++] = 128 + (127 & Lt), Lt >>>= 7;
-         if (At >= bt) throw new Error("RLE buffer overflow");
-         for (pt[At++] = Lt, ht >>>= 0; At < bt && ht >= 128;) pt[At++] = 128 + (127 & ht), ht >>>= 7;
-         if (At >= bt) throw new Error("RLE buffer overflow");
-         pt[At++] = ht
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1540-L1548` → after: `L1617-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1617-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1617-L1756) · [Before (L1540-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1540-L1548)

```diff
-       return pt
-     }, pt.decode = function(tt, pt) {
-       for (var ht, Lt, Rt, At, bt = pt.length, Ut = tt.length, Gt = 0, et = 0; et < Ut;) {
-         for (ht = 0, Lt = 0; et < Ut && tt[et] >= 128;) ht += (127 & tt[et++]) << Lt, Lt += 7;
-         if (ht += tt[et++] << Lt, et >= Ut) throw new Error("RLE buffer underrun");
-         if (Gt + ht > bt) throw new Error("Chunk buffer overflow");
-         for (Rt = 0, Lt = 0; et < Ut && tt[et] >= 128;) Rt += (127 & tt[et++]) << Lt, Lt += 7;
-         if (et >= Ut) throw new Error("RLE buffer underrun");
-         for (Rt += tt[et++] << Lt, At = 0; At < ht; ++At) pt[Gt++] = Rt
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       }
+       destroy() {
+         for (const rr of this.slots.values()) this.release(rr);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       }
+       sync(rr, Wr) {
+         const {
+           video: or
+         } = rr;
+         if (or.seeking) return;
+         const {
+           playing: mr,
+           speed: xr
+         } = this.clock, Vr = mr && xr < 16, Zr = function(rr) {
+ ... (124 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1552-L1619` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1759-L1760) · [Before (L1552-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1552-L1619)

```diff
-   },
-   41933: (tt, pt) => {
-     function ht(tt) {
-       var pt = 32;
-       return (tt &= -tt) && pt--, 65535 & tt && (pt -= 16), 16711935 & tt && (pt -= 8), 252645135 & tt && (pt -= 4), 858993459 & tt && (pt -= 2), 1431655765 & tt && (pt -= 1), pt
-     }
-     pt.INT_BITS = 32, pt.INT_MAX = 2147483647, pt.INT_MIN = -1 << 31, pt.sign = function(tt) {
-       return (tt > 0) - (tt < 0)
-     }, pt.abs = function(tt) {
-       var pt = tt >> 31;
-       return (tt ^ pt) - pt
-     }, pt.min = function(tt, pt) {
-       return pt ^ (tt ^ pt) & -(tt < pt)
-     }, pt.max = function(tt, pt) {
-       return tt ^ (tt ^ pt) & -(tt < pt)
-     }, pt.isPow2 = function(tt) {
- ... (52 more removed lines; see GitHub link above)
+     const So = 1 / 30,
+       Eo = ["#noa-canvas", "#noa-container"];
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1621-L1624` → after: `L1762-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1762-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1762-L1815) · [Before (L1621-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1621-L1624)

```diff
-       static GetPlanes(tt) {
-         const pt = [];
-         for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
-         return Rt.GetPlanesToRef(tt, pt), pt
+       constructor(rr, Wr) {
+         var or, mr, xr, Vr, Zr, dr, Rr, gr;
+         let Xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.yn);
+           const rr = performance.now();
+           this.applySkips();
+           const Wr = this.clock.timeMs();
+           this.annotations.update(Wr, this.clock.speed), this.videoLayer.update(Wr), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Wr)) : this.domLayer.update(Wr, this.clock.playing, rr);
+           const or = this.getState();
+           (null === this.lastState || function(rr, Wr) {
+             return Object.keys(rr).some((or => "positionMs" === or ? Math.floor(rr.positionMs / 1e3) !== Math.floor(Wr.positionMs / 1e3) : rr[or] !== Wr[or]))
+           }(or, this.lastState)) && this.emitState(or)
+         };
+         const nr = () => performance.now();
+         this.lowFps = null !== (or = Xr.lowFps) && void 0 !== or ? or : 25;
+ ... (38 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1626-L1628` → after: `L1817-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1817-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1817-L1828) · [Before (L1626-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1626-L1628)

```diff
-       static GetNearPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
+       getState() {
+         const rr = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(rr),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(rr),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         }
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1630-L1632` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1830-L1831) · [Before (L1630-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1630-L1632)

```diff
-       static GetFarPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1634-L1636` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1833-L1834) · [Before (L1634-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1634-L1636)

```diff
-       static GetLeftPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] + ht[0], pt.normal.y = ht[7] + ht[4], pt.normal.z = ht[11] + ht[8], pt.d = ht[15] + ht[12], pt.normalize()
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1638-L1640` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1836-L1837) · [Before (L1638-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1638-L1640)

```diff
-       static GetRightPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] - ht[0], pt.normal.y = ht[7] - ht[4], pt.normal.z = ht[11] - ht[8], pt.d = ht[15] - ht[12], pt.normalize()
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1642-L1644` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1839-L1840) · [Before (L1642-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1642-L1644)

```diff
-       static GetTopPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] - ht[1], pt.normal.y = ht[7] - ht[5], pt.normal.z = ht[11] - ht[9], pt.d = ht[15] - ht[13], pt.normalize()
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1646-L1648` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1842-L1843) · [Before (L1646-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1646-L1648)

```diff
-       static GetBottomPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] + ht[1], pt.normal.y = ht[7] + ht[5], pt.normal.z = ht[11] + ht[9], pt.d = ht[15] + ht[13], pt.normalize()
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1650-L1651` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1845-L1846) · [Before (L1650-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1650-L1651)

```diff
-       static GetPlanesToRef(tt, pt) {
-         Rt.GetNearPlaneToRef(tt, pt[0]), Rt.GetFarPlaneToRef(tt, pt[1]), Rt.GetLeftPlaneToRef(tt, pt[2]), Rt.GetRightPlaneToRef(tt, pt[3]), Rt.GetTopPlaneToRef(tt, pt[4]), Rt.GetBottomPlaneToRef(tt, pt[5])
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1653-L1656` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1848-L1849) · [Before (L1653-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1653-L1656)

```diff
-       static IsPointInFrustum(tt, pt) {
-         for (let ht = 0; ht < 6; ht++)
-           if (pt[ht].dotCoordinate(tt) < 0) return !1;
-         return !0
+       seekToPosition(rr) {
+         this.seekToTime(this.timeline.toTime(rr))
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1658-L1667` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1851-L1852) · [Before (L1658-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1658-L1667)

```diff
-     }
-   },
-   41957: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt
-     });
-     var Lt = ht(41225);
-     class Rt {
-       constructor(tt, pt, ht, Rt) {
-         this.normal = new Lt.s(tt, pt, ht), this.d = Rt
+       seekBy(rr) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + rr)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1669-L1670` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1854-L1855) · [Before (L1669-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1669-L1670)

```diff
-       bUt() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       stepFrame(rr) {
+         this.clock.pause(), this.seekBy(rr * So * 1e3)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1672-L1673` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1857-L1859) · [Before (L1672-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1672-L1673)

```diff
-       clone() {
-         return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
+       setSpeed(rr) {
+         var Wr;
+         this.clock.setSpeed(rr), null === (Wr = this.domLayer) || void 0 === Wr || Wr.setSpeed(rr), this.emit()
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1675-L1676` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1861-L1862) · [Before (L1675-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1675-L1676)

```diff
-       getClassName() {
-         return "Plane"
+       setSkipInactive(rr) {
+         this.skipInactive = rr, this.emit()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1678-L1680` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1864-L1867) · [Before (L1678-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1678-L1680)

```diff
-       getHashCode() {
-         let tt = this.normal.getHashCode();
-         return tt = 397 * tt ^ this.d, tt
+       goToChapter(rr) {
+         const Wr = this.clock.timeMs(),
+           or = 1 === rr ? this.chapters.find((rr => rr.startMs > Wr + 500)) : this.chapters.findLast((rr => rr.startMs < Wr - 2e3));
+         void 0 !== or && this.seekToTime(or.startMs)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1682-L1764` → after: `L1869-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1869-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1869-L1874) · [Before (L1682-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1682-L1764)

```diff
-       normalize() {
-         const tt = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let pt = 0;
-         return 0 !== tt && (pt = 1 / tt), this.normal.x *= pt, this.normal.y *= pt, this.normal.z *= pt, this.d *= pt, this
-       }
-       transform(tt) {
-         const pt = Rt._TmpMatrix;
-         tt.invertToRef(pt);
-         const ht = pt.m,
-           Lt = this.normal.x,
-           At = this.normal.y,
-           bt = this.normal.z,
-           Ut = this.d,
-           Gt = Lt * ht[0] + At * ht[1] + bt * ht[2] + Ut * ht[3],
-           et = Lt * ht[4] + At * ht[5] + bt * ht[6] + Ut * ht[7],
-           kt = Lt * ht[8] + At * ht[9] + bt * ht[10] + Ut * ht[11],
- ... (67 more removed lines; see GitHub link above)
+       destroy() {
+         var rr;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (rr = this.domLayer) || void 0 === rr || rr.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       }
+       getNotice(rr) {
+         return this.annotations.isHiddenAt(rr) ? "tabHidden" : this.videoLayer.failedAt(rr) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(rr) ? "videoGap" : null : "nothingToShow"
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1766-L1767` → after: `L1876-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1876-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1876-L1884) · [Before (L1766-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1766-L1767)

```diff
-       toGlobal(tt, pt) {
-         return new Lt(this.x * tt, this.y * pt, this.width * tt, this.height * pt)
+       applySkips() {
+         var rr;
+         if (!this.clock.playing) return;
+         const Wr = this.clock.timeMs(),
+           or = this.timeline.nextPlayableTime(Wr);
+         if (null === or) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const mr = this.skipInactive ? this.annotations.inactiveRanges.find((rr => or >= rr.startMs && or < rr.endMs - 500)) : void 0,
+           xr = null !== (rr = null === mr || void 0 === mr ? void 0 : mr.endMs) && void 0 !== rr ? rr : or;
+         xr !== Wr && this.seekToTime(xr)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1769-L1770` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1886-L1887) · [Before (L1769-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1769-L1770)

```diff
-       toGlobalToRef(tt, pt, ht) {
-         return ht.x = this.x * tt, ht.y = this.y * pt, ht.width = this.width * tt, ht.height = this.height * pt, this
+       seekToTime(rr) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, rr))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1772-L1773` → after: `L1889-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1889-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L1889-L1891) · [Before (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1772-L1773)

```diff
-       clone() {
-         return new Lt(this.x, this.y, this.width, this.height)
+       syncDom() {
+         var rr;
+         null === (rr = this.domLayer) || void 0 === rr || rr.sync(this.clock.timeMs(), this.clock.playing)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1776-L1781` → after: `L2107-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2107-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L2107-L2111) · [Before (L1776-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1776-L1781)

```diff
-   },
-   42119: (tt, pt, ht) => {
-     function Lt() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
-         const pt = 16 * Math.random() | 0;
-         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
+ 
+     function Co(rr) {
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === rr ? document.exitFullscreen() : rr.requestFullscreen()).catch((rr => {
+         console.warn("Couldn't toggle fullscreen.", rr)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1784-L1786` → after: `L2114-L2708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2114-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/301.js#L2114-L2708) · [Before (L1784-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/301.js#L1784-L1786)

```diff
-     ht.d(pt, {
-       e: () => Lt
-     })
+ 
+     function Ao(rr) {
+       let {
+         data: Wr,
+         className: or,
+         autoPlay: xr = !1,
+         options: Vr,
+         labels: Zr = Lo,
+         onController: dr
+       } = rr;
+       const Rr = (0, mr.useRef)(null),
+         gr = (0, mr.useRef)(null),
+         Xr = (0, mr.useRef)(Vr);
+       Xr.current = Vr;
+       const nr = (0, mr.useRef)(xr);
+       nr.current = xr;
+ ... (579 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L2)

```diff
- export const ids = [302, 307, 311];
+ export const ids = [302];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L4)

```diff
-   45069: (tt, pt, ht) => {
+   41862: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L7` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L9-L10) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L7)

```diff
-       g: () => Ut
+       g: () => hZ,
+       k: () => SR
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L9-L11` → after: `L12-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L12-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L12-L39) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L9-L11)

```diff
-     var Lt = ht(42964),
-       Rt = ht(44854),
-       At = ht(45044),
+     var mr, xr = Object.defineProperty,
+       Vr = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? xr(rr, Wr, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: or
+       }) : rr[Wr] = or)(rr, "symbol" !== typeof Wr ? Wr + "" : Wr, or),
+       Zr = Object.defineProperty,
+       dr = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? Zr(rr, Wr, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: or
+       }) : rr[Wr] = or)(rr, "symbol" !== typeof Wr ? Wr + "" : Wr, or),
+       Rr = (rr => (rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr))(Rr || {});
+     const gr = {
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L15` → after: `L9968-L9970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R9968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L9968-L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L9968-L9970) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L15)

```diff
-         this.attachedToElement = !1, this.attached = {}, this.camera = tt, this.checkInputs = () => {}
+         Vr(this, "mediaMap", new Map), Vr(this, "warn"), Vr(this, "service"), Vr(this, "speedService"), Vr(this, "emitter"), Vr(this, "getCurrentTime"), Vr(this, "metadataCallbackMap", new Map), this.warn = rr.warn, this.service = rr.service, this.speedService = rr.speedService,  … [truncated]
+           this.syncAllMediaElements()
+         }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L17-L19` → after: `L9972-L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R9972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L9972-L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L9972-L9978) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L17-L19)

```diff
-       add(tt) {
-         const pt = tt.getSimpleName();
-         this.attached[pt] ? Lt.c.Warn("camera input of type " + pt + " already exists on camera") : (this.attached[pt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(t … [truncated]
+       syncAllMediaElements() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           pause: !1
+         };
+         this.mediaMap.forEach(((Wr, or) => {
+           this.syncTargetWithState(or), rr.pause && or.pause()
+         }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L21-L25` → after: `L9980-L9981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R9980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L9980-L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L9980-L9981) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L21-L25)

```diff
-       remove(tt) {
-         for (const pt in this.attached) {
-           const ht = this.attached[pt];
-           if (ht === tt) return ht.detachControl(), ht.camera = null, delete this.attached[pt], void this.rebuildInputCheck()
-         }
+       start() {
+         this.syncAllMediaElements()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L27-L31` → after: `L9983-L9986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R9983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L9983-L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L9983-L9986) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L27-L31)

```diff
-       removeByType(tt) {
-         for (const pt in this.attached) {
-           const ht = this.attached[pt];
-           ht.getClassName() === tt && (ht.detachControl(), ht.camera = null, delete this.attached[pt], this.rebuildInputCheck())
-         }
+       pause() {
+         this.syncAllMediaElements({
+           pause: !0
+         })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L33-L37` → after: `L9988-L10000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R9988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L9988-L10000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L9988-L10000) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L33-L37)

```diff
-       _addCheckInputs(tt) {
-         const pt = this.checkInputs;
-         return () => {
-           pt(), tt()
-         }
+       seekTo(rr) {
+         let {
+           time: Wr,
+           target: or,
+           mediaState: mr
+         } = rr;
+         if (mr.isPlaying) {
+           const rr = (Wr - mr.lastInteractionTimeOffset) / 1e3 * mr.playbackRate,
+             xr = "duration" in or && or.duration;
+           if (Number.isNaN(xr)) return void this.waitForMetadata(or);
+           let Vr = mr.currentTimeAtLastInteraction + rr;
+           or.loop && !1 !== xr && (Vr %= xr), or.currentTime = Vr
+         } else or.pause(), or.currentTime = mr.currentTimeAtLastInteraction
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L39-L40` → after: `L10002-L10016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10002-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10002-L10016) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L39-L40)

```diff
-       attachInput(tt) {
-         this.attachedToElement && tt.attachControl(this.noPreventDefault)
+       waitForMetadata(rr) {
+         if (this.metadataCallbackMap.has(rr)) return;
+         if (!("addEventListener" in rr)) return;
+         const Wr = () => {
+           this.metadataCallbackMap.delete(rr);
+           const Wr = this.mediaMap.get(rr);
+           Wr && this.seekTo({
+             time: this.getCurrentTime(),
+             target: rr,
+             mediaState: Wr
+           })
+         };
+         this.metadataCallbackMap.set(rr, Wr), rr.addEventListener("loadedmetadata", Wr, {
+           once: !0
+         })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L42-L46` → after: `L10018-L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10018-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10018-L10040) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L42-L46)

```diff
-       attachElement() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           tt = !At.c.ForceAttachControlToAlwaysPreventDefault && tt, this.attachedToElement = !0, this.noPreventDefault = tt;
-           for (const pt in this.attached) this.attached[pt].attachControl(tt)
+       getMediaStateFromMutation(rr) {
+         let {
+           target: Wr,
+           timeOffset: or,
+           mutation: mr
+         } = rr;
+         const xr = this.mediaMap.get(Wr),
+           {
+             type: Vr,
+             playbackRate: Zr,
+             currentTime: dr,
+             muted: Rr,
+             volume: gr,
+             loop: Xr
+           } = mr;
+         return {
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L49-L58` → after: `L10043-L10059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10043-L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10043-L10059) · [Before (L49-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L49-L58)

```diff
-       detachElement() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const pt in this.attached) this.attached[pt].detachControl(), tt && (this.attached[pt].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const tt in this.attached) {
-           const pt = this.attached[tt];
-           pt.checkInputs && (this.checkInputs = this._addCheckInputs(pt.checkInputs.bind(pt)))
+       syncTargetWithState(rr) {
+         const Wr = this.mediaMap.get(rr);
+         if (!Wr) return;
+         const {
+           muted: or,
+           loop: mr,
+           volume: xr,
+           isPlaying: Vr
+         } = Wr, Zr = this.service.state.matches("paused"), dr = Wr.playbackRate * this.speedService.state.context.timer.speed;
+         try {
+           this.seekTo({
+             time: this.getCurrentTime(),
+             target: rr,
+             mediaState: Wr
+           }), rr.volume !== xr && (rr.volume = xr), rr.muted = or, rr.loop = mr, rr.playbackRate !== dr && (rr.playbackRate = dr), Vr && !Zr ? rr.play() : rr.pause()
+         } catch (Rr) {
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L61-L62` → after: `L10062-L10088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10062-L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10062-L10088) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       addMediaElements(rr, Wr, or) {
+         if (!["AUDIO", "VIDEO"].includes(rr.nodeName)) return;
+         const mr = rr,
+           xr = or.getMeta(mr);
+         if (!xr || !("attributes" in xr)) return;
+         const Vr = this.service.state.matches("paused"),
+           Zr = xr.attributes;
+         let dr = !1;
+         dr = Zr.rr_mediaState ? "played" === Zr.rr_mediaState : null !== mr.getAttribute("autoplay"), dr && Vr && mr.pause();
+         let Rr = 1;
+         "number" === typeof Zr.rr_mediaPlaybackRate && (Rr = Zr.rr_mediaPlaybackRate);
+         let gr = !1;
+         gr = "boolean" === typeof Zr.rr_mediaMuted ? Zr.rr_mediaMuted : null !== mr.getAttribute("muted");
+         let Xr = !1;
+         Xr = "boolean" === typeof Zr.rr_mediaLoop ? Zr.rr_mediaLoop : null !== mr.getAttribute("loop");
+         let nr = 1;
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L64-L71` → after: `L10090-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10090-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10090-L10100) · [Before (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L64-L71)

```diff
-       serialize(tt) {
-         const pt = {};
-         for (const ht in this.attached) {
-           const tt = this.attached[ht],
-             Lt = Rt.d.Serialize(tt);
-           pt[tt.getClassName()] = Lt
-         }
-         tt.inputsmgr = pt
+       mediaMutation(rr) {
+         let {
+           target: Wr,
+           timeOffset: or,
+           mutation: mr
+         } = rr;
+         this.mediaMap.set(Wr, this.getMediaStateFromMutation({
+           target: Wr,
+           timeOffset: or,
+           mutation: mr
+         })), this.syncTargetWithState(Wr)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L73-L92` → after: `L10102-L10106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10102-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10102-L10106) · [Before (L73-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L73-L92)

```diff
-       parse(tt) {
-         const pt = tt.inputsmgr;
-         if (pt) {
-           this.clear();
-           for (const tt in pt) {
-             const ht = bt[tt];
-             if (ht) {
-               const Lt = pt[tt],
-                 At = Rt.d.Parse((() => new ht), Lt, null);
-               this.add(At)
-             }
-           }
-         } else
-           for (const ht in this.attached) {
-             const pt = bt[this.attached[ht].getClassName()];
-             if (pt) {
- ... (4 more removed lines; see GitHub link above)
+       isSupportedMediaElement(rr) {
+         return ["AUDIO", "VIDEO"].includes(rr.nodeName)
+       }
+       reset() {
+         this.mediaMap.clear()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L95-L147` → after: `L10109-L10143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10109-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10109-L10143) · [Before (L95-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L95-L147)

```diff
-   },
-   45076: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Lt.b
-     });
-     var Lt = ht(45082);
-     (0, Lt.c)()
-   },
-   45082: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => kt,
-       c: () => Tt
-     });
-     var Lt = ht(44827),
-       Rt = ht(44835),
-       At = ht(41225),
- ... (37 more removed lines; see GitHub link above)
+ 
+     function ZR(rr, Wr) {
+       if ("DIALOG" !== rr.nodeName || rr instanceof mV) return;
+       const or = rr,
+         mr = or.open,
+         xr = mr && or.matches("dialog:modal"),
+         Vr = or.getAttribute("rr_open_mode"),
+         Zr = "string" === typeof(null == Wr ? void 0 : Wr.attributes.open) || "string" === typeof or.getAttribute("open"),
+         dr = "modal" === Vr;
+       mr && !(xr && "non-modal" === Vr || !xr && dr) || (or.isConnected ? (mr && or.close(), Zr && (dr ? or.showModal() : or.show())) : console.warn("dialog is not attached to the dom", or))
+     }
+ 
+     function dR(rr, Wr) {
+       if ("DIALOG" !== rr.nodeName || rr instanceof mV) return;
+       const or = rr;
+       or.isConnected ? null === Wr.attributes.open && (or.removeAttribute("open"), or.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", or)
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L149-L150` → after: `L10145-L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10145-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10145-L10311) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L149-L150)

```diff
-           getTypeID() {
-             return Ut.d.LIGHTTYPEID_HEMISPHERICLIGHT
+         }
+       },
+       gR = "[replayer]",
+       XR = {
+         duration: 500,
+         lineCap: "round",
+         lineWidth: 3,
+         strokeStyle: "red"
+       };
+ 
+     function nR(rr) {
+       return rr.type == OZ.IncrementalSnapshot && (rr.data.source == kZ.TouchMove || rr.data.source == kZ.MouseInteraction && rr.data.type == hZ.TouchStart)
+     }
+     class SR {
+       constructor(rr, Wr) {
+         var or = this;
+ ... (151 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L152-L153` → after: `L10313-L10315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10313-L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10313-L10315) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L152-L153)

```diff
-           prepareLightSpecificDefines(tt, pt) {
-             tt["HEMILIGHT" + pt] = !0
+           if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove(" … [truncated]
+             const [rr, Wr] = this.lastMouseDownEvent;
+             rr.dispatchEvent(Wr)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L155-L166` → after: `L10317-L10355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10317-L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10317-L10355) · [Before (L155-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L155-L166)

```diff
-         }, (() => {
-           const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Gt[Symbol.metadata] ?? null) : void 0;
-           pt = [(0, Rt.m)()], ht = [(0, Rt.H)()], (0, Lt.h)(null, null, pt, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: tt => "groundColor" in tt,
-               get: tt => tt.groundColor,
-               set: (tt, pt) => {
-                 tt.groundColor = pt
+           this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
+         })), this.emitter.on(tZ.PlayBack, (() => {
+           this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
+         }));
+         const xr = new cd([], {
+           speed: this.config.speed
+         });
+         this.service = Pd({
+           events: rr.map((rr => Wr && Wr.unpackFn ? Wr.unpackFn(rr) : rr)).sort(((rr, Wr) => rr.timestamp - Wr.timestamp)),
+           timer: xr,
+           timeOffset: 0,
+           baselineTime: 0,
+           lastPlayedEvent: null
+         }, {
+           getCastFn: this.getCastFn,
+           applyEventsSynchronously: this.applyEventsSynchronously,
+ ... (23 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L169-L179` → after: `L10358-L10367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10358-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10358-L10367) · [Before (L169-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L169-L179)

```diff
-             metadata: At
-           }, et, kt), (0, Lt.h)(null, null, ht, {
-             kind: "field",
-             name: "direction",
-             static: !1,
-             private: !1,
-             access: {
-               has: tt => "direction" in tt,
-               get: tt => tt.direction,
-               set: (tt, pt) => {
-                 tt.direction = pt
+             skipping: {
+               on: {
+                 BACK_TO_NORMAL: {
+                   target: "normal",
+                   actions: ["restoreSpeed"]
+                 },
+                 SET_SPEED: {
+                   target: "normal",
+                   actions: ["setSpeed"]
+                 }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L182-L187` → after: `L10376-L10385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10376-L10385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10376-L10385) · [Before (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L182-L187)

```diff
-             metadata: At
-           }, mt, Tt), At && Object.defineProperty(tt, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: At
+             recordSpeed: Md({
+               normalSpeed: rr => rr.timer.speed
+             }),
+             restoreSpeed: rr => {
+               rr.timer.setSpeed(rr.normalSpeed)
+             }
+           }
+         })), this.speedService.start(), this.speedService.subscribe((rr => {
+           this.emitter.emit(tZ.StateChange, {
+             speed: rr
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L189-L218` → after: `L10387-L10411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10387-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10387-L10411) · [Before (L189-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L189-L218)

```diff
-         })(), tt
-       })(),
-       mt = !1;
- 
-     function Tt() {
-       mt || (mt = !0, Gt.c.AddNodeConstructor("Light_Type_3", ((tt, pt) => () => new kt(tt, At.s.Zero(), pt))), (0, et.e)("BABYLON.HemisphericLight", kt))
-     }
-   },
-   41327: (tt, pt, ht) => {
-     ht.d(pt, {
-       Color3: () => Lt.c,
-       d: () => Lt.e
-     });
-     var Lt = ht(41329);
-     (0, Lt.g)()
-   },
- ... (14 more removed lines; see GitHub link above)
+         })), this.mediaManager = new VR({
+           warn: this.warn.bind(this),
+           service: this.service,
+           speedService: this.speedService,
+           emitter: this.emitter,
+           getCurrentTime: this.getCurrentTime.bind(this)
+         });
+         const Zr = this.service.state.context.events.find((rr => rr.type === OZ.Meta)),
+           dr = this.service.state.context.events.find((rr => rr.type === OZ.FullSnapshot));
+         if (Zr) {
+           const {
+             width: rr,
+             height: Wr
+           } = Zr.data;
+           setTimeout((() => {
+             this.emitter.emit(tZ.Resize, {
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L220-L222` → after: `L10413-L10414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10413-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10413-L10414) · [Before (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L220-L222)

```diff
-       static GetFarPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
+       get timer() {
+         return this.service.state.context.timer
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L224-L226` → after: `L10416-L10417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10416-L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10416-L10417) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L224-L226)

```diff
-       static GetLeftPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] + ht[0], pt.normal.y = ht[7] + ht[4], pt.normal.z = ht[11] + ht[8], pt.d = ht[15] + ht[12], pt.normalize()
+       on(rr, Wr) {
+         return this.emitter.on(rr, Wr), this
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L228-L230` → after: `L10419-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10419-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10419-L10420) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L228-L230)

```diff
-       static GetRightPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] - ht[0], pt.normal.y = ht[7] - ht[4], pt.normal.z = ht[11] - ht[8], pt.d = ht[15] - ht[12], pt.normalize()
+       off(rr, Wr) {
+         return this.emitter.off(rr, Wr), this
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L232-L234` → after: `L10422-L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10422-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10422-L10430) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L232-L234)

```diff
-       static GetTopPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] - ht[1], pt.normal.y = ht[7] - ht[5], pt.normal.z = ht[11] - ht[9], pt.d = ht[15] - ht[13], pt.normalize()
+       setConfig(rr) {
+         Object.keys(rr).forEach((Wr => {
+           rr[Wr], this.config[Wr] = rr[Wr]
+         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof rr.speed && this.speedService.send({
+           type: "SET_SPEED",
+           payload: {
+             speed: rr.speed
+           }
+         }), "undefined" !== typeof rr.mouseTail && (!1 === rr.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L236-L238` → after: `L10432-L10439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10432-L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10432-L10439) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L236-L238)

```diff
-       static GetBottomPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] + ht[1], pt.normal.y = ht[7] + ht[5], pt.normal.z = ht[11] + ht[9], pt.d = ht[15] + ht[13], pt.normalize()
+       getMetaData() {
+         const rr = this.service.state.context.events[0],
+           Wr = this.service.state.context.events[this.service.state.context.events.length - 1];
+         return {
+           startTime: rr.timestamp,
+           endTime: Wr.timestamp,
+           totalTime: Wr.timestamp - rr.timestamp
+         }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L240-L241` → after: `L10441-L10442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10441-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10441-L10442) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L240-L241)

```diff
-       static GetPlanesToRef(tt, pt) {
-         Rt.GetNearPlaneToRef(tt, pt[0]), Rt.GetFarPlaneToRef(tt, pt[1]), Rt.GetLeftPlaneToRef(tt, pt[2]), Rt.GetRightPlaneToRef(tt, pt[3]), Rt.GetTopPlaneToRef(tt, pt[4]), Rt.GetBottomPlaneToRef(tt, pt[5])
+       getCurrentTime() {
+         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L243-L246` → after: `L10444-L10449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10444-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10444-L10449) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L243-L246)

```diff
-       static IsPointInFrustum(tt, pt) {
-         for (let ht = 0; ht < 6; ht++)
-           if (pt[ht].dotCoordinate(tt) < 0) return !1;
-         return !0
+       getTimeOffset() {
+         const {
+           baselineTime: rr,
+           events: Wr
+         } = this.service.state.context;
+         return rr - Wr[0].timestamp
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L248-L257` → after: `L10451-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10451-L10452) · [Before (L248-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L248-L257)

```diff
-     }
-   },
-   41957: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt
-     });
-     var Lt = ht(41225);
-     class Rt {
-       constructor(tt, pt, ht, Rt) {
-         this.normal = new Lt.s(tt, pt, ht), this.d = Rt
+       getMirror() {
+         return this.mirror
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L259-L260` → after: `L10454-L10464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10454-L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10454-L10464) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L259-L260)

```diff
-       bUt() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       play() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         var Wr, or;
+         this.service.state.matches("paused") || this.service.send({
+           type: "PAUSE"
+         }), this.service.send({
+           type: "PLAY",
+           payload: {
+             timeOffset: rr
+           }
+         }), null == (or = null == (Wr = this.iframe.contentDocument) ? void 0 : Wr.getElementsByTagName("html")[0]) || or.classList.remove("rrweb-paused"), this.emitter.emit(tZ.Start)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L262-L263` → after: `L10466-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10466-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10466-L10472) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L262-L263)

```diff
-       clone() {
-         return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
+       pause(rr) {
+         var Wr, or;
+         void 0 === rr && this.service.state.matches("playing") && this.service.send({
+           type: "PAUSE"
+         }), "number" === typeof rr && (this.play(rr), this.service.send({
+           type: "PAUSE"
+         })), null == (or = null == (Wr = this.iframe.contentDocument) ? void 0 : Wr.getElementsByTagName("html")[0]) || or.classList.add("rrweb-paused"), this.emitter.emit(tZ.Pause)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L265-L266` → after: `L10474-L10476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10474-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10474-L10476) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L265-L266)

```diff
-       getClassName() {
-         return "Plane"
+       resume() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(rr), this.emitter.emit(tZ.Resume)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L268-L270` → after: `L10478-L10479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10478-L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10478-L10479) · [Before (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L268-L270)

```diff
-       getHashCode() {
-         let tt = this.normal.getHashCode();
-         return tt = 397 * tt ^ this.d, tt
+       destroy() {
+         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(tZ.Destroy)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L272-L306` → after: `L10481-L10487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10481-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10481-L10487) · [Before (L272-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L272-L306)

```diff
-       normalize() {
-         const tt = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let pt = 0;
-         return 0 !== tt && (pt = 1 / tt), this.normal.x *= pt, this.normal.y *= pt, this.normal.z *= pt, this.d *= pt, this
-       }
-       transform(tt) {
-         const pt = Rt._TmpMatrix;
-         tt.invertToRef(pt);
-         const ht = pt.m,
-           Lt = this.normal.x,
-           At = this.normal.y,
-           bt = this.normal.z,
-           Ut = this.d,
-           Gt = Lt * ht[0] + At * ht[1] + bt * ht[2] + Ut * ht[3],
-           et = Lt * ht[4] + At * ht[5] + bt * ht[6] + Ut * ht[7],
-           kt = Lt * ht[8] + At * ht[9] + bt * ht[10] + Ut * ht[11],
- ... (19 more removed lines; see GitHub link above)
+       startLive(rr) {
+         this.service.send({
+           type: "TO_LIVE",
+           payload: {
+             baselineTime: rr
+           }
+         })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L308-L309` → after: `L10489-L10496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10489-L10496) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L308-L309)

```diff
-       isFrontFacingTo(tt, pt) {
-         return Lt.s.Dot(this.normal, tt) <= pt
+       addEvent(rr) {
+         const Wr = this.config.unpackFn ? this.config.unpackFn(rr) : rr;
+         nR(Wr) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
+           type: "ADD_EVENT",
+           payload: {
+             event: Wr
+           }
+         })))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L311-L312` → after: `L10498-L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10498-L10499) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L311-L312)

```diff
-       signedDistanceTo(tt) {
-         return Lt.s.Dot(tt, this.normal) + this.d
+       enableInteract() {
+         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L314-L315` → after: `L10501-L10502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10501-L10502) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L314-L315)

```diff
-       static FromArray(tt) {
-         return new Rt(tt[0], tt[1], tt[2], tt[3])
+       disableInteract() {
+         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L317-L319` → after: `L10504-L10505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10504-L10505) · [Before (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L317-L319)

```diff
-       static FromPoints(tt, pt, ht) {
-         const Lt = new Rt(0, 0, 0, 0);
-         return Lt.copyFromPoints(tt, pt, ht), Lt
+       resetCache() {
+         this.cache = jo()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L321-L323` → after: `L10507-L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10507-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10507-L10519) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L321-L323)

```diff
-       static FromPositionAndNormal(tt, pt) {
-         const ht = new Rt(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(tt, pt, ht)
+       setupDom() {
+         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
+           var Wr;
+           if (!rr.root.isConnected) throw new Error(rm);
+           const or = rr.root.ownerDocument.createElement("iframe");
+           for (const [xr, Vr] of Object.entries(rr.iframeAttributes || {})) "sandbox" !== xr && or.setAttribute(xr, Vr);
+           or.setAttribute("sandbox", "allow-same-origin"), rr.root.appendChild(or);
+           const mr = or.contentDocument;
+           if (!mr || !or.contentWindow) throw null == (Wr = or.parentNode) || Wr.removeChild(or), new Error(rm);
+           return Wm.add(mr), or
+         }({
+           root: this.wrapper
+         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (hd(this.iframe.contentWindow, this.iframe.contentDocument), NZ(this.iframe.contentWindow))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L325-L326` → after: `L10521-L10555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10521-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10521-L10555) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L325-L326)

```diff
-       static FromPositionAndNormalToRef(tt, pt, ht) {
-         return ht.normal.Jw(pt), ht.normal.normalize(), ht.d = -tt.dot(ht.normal), ht
+       rebuildFullSnapshot(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
+         const or = [],
+           mr = new Set,
+           xr = (Wr, xr) => {
+             if ("DIALOG" === Wr.nodeName && mr.add(Wr), this.collectIframeAndAttachDocument(or, Wr), this.mediaManager.isSupportedMediaElement(Wr)) {
+               const {
+                 events: or
+               } = this.service.state.context;
+               this.mediaManager.addMediaElements(Wr, rr.timestamp - or[0].timestamp, this.mirror)
+             }
+             for (const rr of this.config.plugins || []) rr.onBuild && rr.onBuild(Wr, {
+               id: xr,
+               replayer: this
+ ... (19 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L328-L330` → after: `L10557-L10575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10557-L10575) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L328-L330)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(tt, pt, ht) {
-         const Rt = -(pt.x * tt.x + pt.y * tt.y + pt.z * tt.z);
-         return Lt.s.Dot(ht, pt) + Rt
+       insertStyleRules(rr, Wr) {
+         var or;
+         const mr = (xr = this.config.blockClass, [`.${xr} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
+         var xr;
+         if (this.config.pauseAnimation && mr.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), mr.length)
+           if (this.usingVirtualDom) {
+             const or = this.virtualDom.createElement("style");
+             this.virtualDom.mirror.add(or, vV(or, this.virtualDom.unserializedId)), rr.insertBefore(or, Wr), or.rules.push({
+               source: kZ.StyleSheetRule,
+               adds: mr.map(((rr, Wr) => ({
+                 rule: rr,
+                 index: Wr
+               })))
+             })
+           } else {
+             const xr = document.createElement("style");
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L332-L354` → after: `L10577-L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10577-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10577-L10610) · [Before (L332-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L332-L354)

```diff
-     }
-     Rt._TmpMatrix = Lt.c.Identity()
-   },
-   41223: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       Matrix: () => Lt.c,
-       Quaternion: () => Lt.g,
-       RegisterMathVector: () => Lt.k,
-       TmpVectors: () => Lt.n,
-       Vector2: () => Lt.p,
-       ar: () => Lt.s,
-       Vector4: () => Lt.w
-     });
-     var Lt = ht(41225);
-     (0, Lt.k)()
-   },
- ... (7 more removed lines; see GitHub link above)
+       attachDocumentToIframe(rr, Wr) {
+         const or = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
+           mr = [],
+           xr = new Set,
+           Vr = (rr, Vr) => {
+             "DIALOG" === rr.nodeName && xr.add(rr), this.collectIframeAndAttachDocument(mr, rr);
+             const Zr = or.getMeta(rr);
+             if ((null == Zr ? void 0 : Zr.type) === eZ.Element && "HTML" === (null == Zr ? void 0 : Zr.tagName.toUpperCase())) {
+               const {
+                 documentElement: rr,
+                 head: or
+               } = Wr.contentDocument;
+               this.insertStyleRules(rr, or)
+             }
+             if (!this.usingVirtualDom)
+               for (const Wr of this.config.plugins || []) Wr.onBuild && Wr.onBuild(rr, {
+ ... (18 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L356-L357` → after: `L10612-L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10612-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10612-L10619) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L356-L357)

```diff
-       toGlobal(tt, pt) {
-         return new Lt(this.x * tt, this.y * pt, this.width * tt, this.height * pt)
+       collectIframeAndAttachDocument(rr, Wr) {
+         if (DZ(Wr, this.mirror)) {
+           const or = this.newDocumentQueue.find((rr => rr.parentId === this.mirror.getId(Wr)));
+           or && rr.push({
+             mutationInQueue: or,
+             builtNode: Wr
+           })
+         }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L359-L360` → after: `L10621-L10643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10621-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10621-L10643) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L359-L360)

```diff
-       toGlobalToRef(tt, pt, ht) {
-         return ht.x = this.x * tt, ht.y = this.y * pt, ht.width = this.width * tt, ht.height = this.height * pt, this
+       waitForStylesheetLoad() {
+         var rr;
+         const Wr = null == (rr = this.iframe.contentDocument) ? void 0 : rr.head;
+         if (Wr) {
+           const rr = new Set;
+           let or, mr = this.service.state;
+           const xr = () => {
+             mr = this.service.state
+           };
+           this.emitter.on(tZ.Start, xr), this.emitter.on(tZ.Pause, xr);
+           const Vr = () => {
+             this.emitter.off(tZ.Start, xr), this.emitter.off(tZ.Pause, xr)
+           };
+           Wr.querySelectorAll('link[rel="stylesheet"]').forEach((Wr => {
+             Wr.sheet || (rr.add(Wr), Wr.addEventListener("load", (() => {
+               rr.delete(Wr), 0 === rr.size && -1 !== or && (mr.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(tZ.LoadStylesheetEnd), or && clearTimeout(or), Vr())
+ ... (7 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L362-L363` → after: `L10645-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10645-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10645-L10653) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L362-L363)

```diff
-       clone() {
-         return new Lt(this.x, this.y, this.width, this.height)
+       async preloadAllImages() {
+         const rr = [];
+         for (const Wr of this.service.state.context.events)
+           if (Wr.type === OZ.IncrementalSnapshot && Wr.data.source === kZ.CanvasMutation) {
+             rr.push(this.deserializeAndPreloadCanvasEvents(Wr.data, Wr));
+             ("commands" in Wr.data ? Wr.data.commands : [Wr.data]).forEach((rr => {
+               this.preloadImages(rr, Wr)
+             }))
+           } return Promise.all(rr)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L365-L425` → after: `L10655-L10661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10655-L10661) · [Before (L365-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L365-L425)

```diff
-     }
-   },
-   45238: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => et
-     });
-     var Lt = ht(41225),
-       Rt = ht(41329),
-       At = ht(45242),
-       bt = ht(45254),
-       Ut = ht(45274);
- 
-     function Gt(tt) {
-       let pt = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const ht = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         At = [],
- ... (45 more removed lines; see GitHub link above)
+       preloadImages(rr, Wr) {
+         if ("drawImage" === rr.property && "string" === typeof rr.args[0] && !this.imageMap.has(Wr)) {
+           const rr = document.createElement("canvas"),
+             Wr = rr.getContext("2d"),
+             or = null == Wr ? void 0 : Wr.createImageData(rr.width, rr.height);
+           null == Wr || Wr.putImageData(or, 0, 0)
+         }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L427-L480` → after: `L10663-L10685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10663-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10663-L10685) · [Before (L427-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L427-L480)

```diff
-       return Bt
-     }
- 
-     function et(tt) {
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Lt = new At.b(tt, ht);
-       pt.sideOrientation = At.b._GetDefaultSideOrientation(pt.sideOrientation), Lt._originalBuilderSideOrientation = pt.sideOrientation;
-       return Gt(pt).applyToMesh(Lt, pt.updatable), Lt
-     }
-     let kt = !1;
-     kt || (kt = !0, bt.b.CreateBox = Gt, At.b.CreateBox = function(tt, pt) {
-       return et(tt, {
-         size: pt,
-         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
-         updatable: arguments.length > 3 ? arguments[3] : void 0
- ... (38 more removed lines; see GitHub link above)
+       async deserializeAndPreloadCanvasEvents(rr, Wr) {
+         if (!this.canvasEventMap.has(Wr)) {
+           const or = {
+             isUnchanged: !0
+           };
+           if ("commands" in rr) {
+             const mr = await Promise.all(rr.commands.map((async rr => {
+               const Wr = await Promise.all(rr.args.map(WR(this.imageMap, null, or)));
+               return {
+                 ...rr,
+                 args: Wr
+               }
+             })));
+             !1 === or.isUnchanged && this.canvasEventMap.set(Wr, {
+               ...rr,
+               commands: mr
+ ... (7 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L485-L523` → after: `L10689-L10849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10689-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10689-L10849) · [Before (L485-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L485-L523)

```diff
-       const Gt = new At.b;
-       return Gt.indices = pt, Gt.positions = ht, Rt && (Gt.colors = bt), Gt
-     }
- 
-     function kt(tt) {
-       const pt = tt.dashSize || 3,
-         ht = tt.gapSize || 1,
-         Rt = tt.dashNb || 200,
-         bt = tt.points,
-         Ut = [],
-         Gt = [],
-         et = Lt.s.Zero();
-       let kt, mt, Tt, Ot = 0,
-         rt = 0;
-       for (Tt = 0; Tt < bt.length - 1; Tt++) bt[Tt + 1].subtractToRef(bt[Tt], et), Ot += et.length();
-       const ft = Ot / Rt,
- ... (23 more removed lines; see GitHub link above)
+       applyIncremental(rr, Wr) {
+         var or, mr, xr;
+         const {
+           data: Vr
+         } = rr;
+         switch (Vr.source) {
+           case kZ.Mutation:
+             try {
+               this.applyMutation(Vr, Wr)
+             } catch (Zr) {
+               this.warn(`Exception in mutation ${Zr.message||Zr}`, Vr)
+             }
+             break;
+           case kZ.Drag:
+           case kZ.TouchMove:
+           case kZ.MouseMove:
+ ... (145 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L604-L609` → after: `L10852-L10874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10852-L10874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10852-L10874) · [Before (L604-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L604-L609)

```diff
-       constructor(tt) {
-         let pt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           Lt = arguments.length > 5 ? arguments[5] : void 0,
-           Rt = arguments.length > 6 ? arguments[6] : void 0,
-           Ut = arguments.length > 7 ? arguments[7] : void 0;
-         super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, pt, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Lt, this.useVertexAlpha = Rt, this.color = new  … [truncated]
+       applyMutation(rr, Wr) {
+         if (this.config.useVirtualDom && !this.usingVirtualDom && Wr && (this.usingVirtualDom = !0, eV(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
+           for (const Rr in this.legacy_missingNodeRetryMap) try {
+             const rr = this.legacy_missingNodeRetryMap[Rr],
+               Wr = tV(rr.node, this.virtualDom, this.mirror);
+             Wr && (rr.node = Wr)
+           } catch (dr) {
+             this.warn(dr)
+           }
+         const or = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
+         rr.removes = rr.removes.filter((Wr => !!or.RH(Wr.id) || (this.warnNodeNotFound(rr, Wr.id), !1))), rr.removes.forEach((Wr => {
+           var mr;
+           const xr = or.RH(Wr.id);
+           if (!xr) return;
+           let Vr = or.RH(Wr.parentId);
+           if (!Vr) return this.warnNodeNotFound(rr, Wr.parentId);
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L611-L621` → after: `L10876-L10932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10876-L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10876-L10932) · [Before (L611-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L611-L621)

```diff
-           attributes: [bt.l.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? Gt.defines.push("#define VERTEXALPHA") : Gt.needAlphaBlending = !1, this.useVertexColor ? (Gt.defines.push("#define VERTEXCOLOR"), Gt.attributes.push(bt.l.ColorKind)) : (Gt.uniforms.push("color"), this._color4 = new At.e), Ut) this.material = Ut;
-         else {
-           this.bJ().Vr().isWebGPU && !Tt.ForceGLSL && (this._shaderLanguage = 1), Gt.shaderLanguage = this._shaderLanguage, Gt.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([ht.e(710).then((() => ht(58710))), ht.e(716).then((() => ht(58713)))]) : await Promise.all([ht.e(692).then((() => ht(58721))), ht.e(698).then((() => ht(58723)))])
+             ...this.legacy_missingNodeRetryMap
+           },
+           xr = [],
+           Vr = rr => {
+             var Wr, Vr;
+             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+             let Zr = or.RH(rr.parentId);
+             if (!Zr) return rr.node.type === eZ.Document ? this.newDocumentQueue.push(rr) : xr.push(rr);
+             rr.node.isShadow && (LZ(Zr) || Zr.attachShadow({
+               mode: "open"
+             }), Zr = Zr.shadowRoot);
+             let dr = null,
+               Rr = null;
+             if (rr.previousId && (dr = or.RH(rr.previousId)), rr.nextId && (Rr = or.RH(rr.nextId)), (rr => {
+                 let Wr = null;
+                 return rr.nextId && (Wr = or.RH(rr.nextId)), null !== rr.nextId && void 0 !== rr.nextId && -1 !== rr.nextId && !Wr
+ ... (41 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L623-L624` → after: `L10934-L10948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R10934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L10934-L10948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L10934-L10948) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L623-L624)

```diff
-           const tt = new kt.o("colorShader", this.bJ(), "color", Gt, !1);
-           tt.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(tt)
+         rr.adds.forEach((rr => {
+           Vr(rr)
+         }));
+         const Zr = Date.now();
+         for (; xr.length;) {
+           const rr = UZ(xr);
+           if (xr.length = 0, Date.now() - Zr > 500) {
+             this.warn("Timeout in the loop, please check the resolve tree data:", rr);
+             break
+           }
+           for (const Wr of rr) {
+             or.RH(Wr.value.parentId) ? zZ(Wr, (rr => {
+               Vr(rr)
+             })) : this.debug("Drop resolve tree since there is no parent for the root node.", Wr)
+           }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L627-L628` → after: `L11022-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11022-L11043) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L627-L628)

```diff
-       getClassName() {
-         return "LinesMesh"
+       applyScroll(rr, Wr) {
+         var or, mr;
+         const xr = this.mirror.RH(rr.id);
+         if (!xr) return this.debugNodeNotFound(rr, rr.id);
+         const Vr = this.mirror.getMeta(xr);
+         if (xr === this.iframe.contentDocument) null == (or = this.iframe.contentWindow) || or.scrollTo({
+           top: rr.y,
+           left: rr.x,
+           behavior: Wr ? "auto" : "smooth"
+         });
+         else if ((null == Vr ? void 0 : Vr.type) === eZ.Document) null == (mr = xr.defaultView) || mr.scrollTo({
+           top: rr.y,
+           left: rr.x,
+           behavior: Wr ? "auto" : "smooth"
+         });
+         else try {
+ ... (6 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L630-L631` → after: `L11045-L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11045-L11050) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L630-L631)

```diff
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
+       applyInput(rr) {
+         const Wr = this.mirror.RH(rr.id);
+         if (!Wr) return this.debugNodeNotFound(rr, rr.id);
+         try {
+           Wr.checked = rr.isChecked, Wr.value = rr.text
+         } catch (or) {}
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L633-L637` → after: `L11052-L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11052-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11052-L11078) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L633-L637)

```diff
-       set material(tt) {
-         const pt = this.material;
-         if (pt === tt) return;
-         const ht = pt && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(tt), ht && pt?.dispose()
+       applySelection(rr) {
+         try {
+           const Wr = new Set,
+             or = rr.zS.map((rr => {
+               let {
+                 start: or,
+                 startOffset: mr,
+                 end: xr,
+                 endOffset: Vr
+               } = rr;
+               const Zr = this.mirror.RH(or),
+                 dr = this.mirror.RH(xr);
+               if (!Zr || !dr) return;
+               const Rr = new Range;
+               Rr.setStart(Zr, mr), Rr.setEnd(dr, Vr);
+               const gr = Zr.ownerDocument,
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L639-L640` → after: `L11080-L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11080-L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11080-L11083) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L639-L640)

```diff
-       _setInternalMaterial(tt) {
-         this._setMaterial(tt), this.material && (this.material.fillMode = et.b.LineListDrawMode, this.material.disableLighting = !0)
+       applyStyleSheetMutation(rr) {
+         var Wr;
+         let or = null;
+         rr.styleId ? or = this.styleMirror.getStyle(rr.styleId) : rr.id && (or = (null == (Wr = this.mirror.RH(rr.id)) ? void 0 : Wr.sheet) || null), or && (rr.source === kZ.StyleSheetRule ? this.applyStyleSheetRule(rr, or) : rr.source === kZ.StyleDeclaration && this.applyStyleDe … [truncated]
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L642-L643` → after: `L11085-L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11085-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11085-L11154) · [Before (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L642-L643)

```diff
-       get checkCollisions() {
-         return !1
+       applyStyleSheetRule(rr, Wr) {
+         var or, mr, xr, Vr;
+         if (null == (or = rr.adds) || or.forEach((rr => {
+             let {
+               rule: or,
+               index: mr
+             } = rr;
+             try {
+               if (Array.isArray(mr)) {
+                 const {
+                   positions: rr,
+                   index: xr
+                 } = QZ(mr), Vr = lZ(Wr.cssRules, rr);
+                 null == Vr || Vr.insertRule(or, xr)
+               } else {
+                 const rr = void 0 === mr ? void 0 : Math.min(mr, Wr.cssRules.length);
+ ... (54 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L645-L649` → after: `L11156-L11161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11156-L11161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11156-L11161) · [Before (L645-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L645-L649)

```diff
-       set checkCollisions(tt) {}
-       _bind(tt, pt) {
-         if (!this._geometry) return this;
-         const ht = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
-         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(pt, ht) : this._geometry._bind(pt, ht, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+       legacy_resolveMissingNode(rr, Wr, or, mr) {
+         const {
+           previousId: xr,
+           nextId: Vr
+         } = mr, Zr = xr && rr[xr], dr = Vr && rr[Vr];
+         if (Zr) {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L651-L655` → after: `L11163-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11163-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11163-L11173) · [Before (L651-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L651-L655)

```diff
-             r: tt,
-             g: pt,
-             b: ht
-           } = this.color;
-           this._color4.set(tt, pt, ht, this.alpha), this.material.setColor4("color", this._color4)
+             node: mr,
+             mutation: xr
+           } = Zr;
+           Wr.insertBefore(mr, or), delete rr[xr.node.id], delete this.legacy_missingNodeRetryMap[xr.node.id], (xr.previousId || xr.nextId) && this.legacy_resolveMissingNode(rr, Wr, mr, xr)
+         }
+         if (dr) {
+           const {
+             node: mr,
+             mutation: xr
+           } = dr;
+           Wr.insertBefore(mr, or.nextSibling), delete rr[xr.node.id], delete this.legacy_missingNodeRetryMap[xr.node.id], (xr.previousId || xr.nextId) && this.legacy_resolveMissingNode(rr, Wr, mr, xr)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L659-L662` → after: `L11176-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11176-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11176-L11185) · [Before (L659-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L659-L662)

```diff
-       _draw(tt, pt, ht) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         const Lt = this.bJ().Vr();
-         return this._unIndexed ? Lt.drawArraysType(et.b.LineListDrawMode, tt.verticesStart, tt.verticesCount, ht) : Lt.drawElementsType(et.b.LineListDrawMode, tt.indexStart, tt.indexCount, ht), this
+       moveAndHover(rr, Wr, or, mr, xr) {
+         const Vr = this.mirror.RH(or);
+         if (!Vr) return this.debugNodeNotFound(xr, or);
+         const Zr = KZ(Vr, this.iframe),
+           dr = rr * Zr.absoluteScale + Zr.x,
+           Rr = Wr * Zr.absoluteScale + Zr.y;
+         this.mouse.style.left = `${dr}px`, this.mouse.style.top = `${Rr}px`, mr || this.drawMouseTail({
+           x: dr,
+           y: Rr
+         }), this.hoverElements(Vr)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L664-L666` → after: `L11187-L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11187-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11187-L11201) · [Before (L664-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L664-L666)

```diff
-       dispose(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || pt) && this.material?.dispose(!1, !1, !0), super.dispose(tt)
+       drawMouseTail(rr) {
+         if (!this.mouseTail) return;
+         const {
+           lineCap: Wr,
+           lineWidth: or,
+           strokeStyle: mr,
+           duration: xr
+         } = !0 === this.config.mouseTail ? XR : Object.assign({}, XR, this.config.mouseTail), Vr = () => {
+           if (!this.mouseTail) return;
+           const rr = this.mouseTail.getContext("2d");
+           rr && this.tailPositions.length && (rr.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), rr.beginPath(), rr.lineWidth = or, rr.lineCap = Wr, rr.strokeStyle = mr, rr.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Wr => r … [truncated]
+         };
+         this.tailPositions.push(rr), Vr(), setTimeout((() => {
+           this.tailPositions = this.tailPositions.filter((Wr => Wr !== rr)), Vr()
+         }), xr / this.speedService.state.context.timer.speed)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L668-L675` → after: `L11203-L11209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11203-L11209) · [Before (L668-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L668-L675)

```diff
-       clone(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           ht = arguments.length > 2 ? arguments[2] : void 0;
-         if (pt && void 0 === pt._addToSceneRootNodes) {
-           const ht = pt;
-           return ht.source = this, new Tt(tt, this.bJ(), ht.parent, ht.source, ht.doNotCloneChildren)
-         }
-         return new Tt(tt, this.bJ(), pt, this, ht)
+       hoverElements(rr) {
+         var Wr;
+         null == (Wr = this.lastHoveredRootNode || this.iframe.contentDocument) || Wr.querySelectorAll(".\\:hover").forEach((rr => {
+           rr.classList.remove(":hover")
+         })), this.lastHoveredRootNode = rr.getRootNode();
+         let or = rr;
+         for (; or;) or.classList && or.classList.add(":hover"), or = or.parentElement
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L677-L683` → after: `L11211-L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11211-L11212) · [Before (L677-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L677-L683)

```diff
-       createInstance(tt) {
-         const pt = new Ot(tt, this);
-         if (this.R6) {
-           pt.R6 = {};
-           for (const tt in this.R6) pt.R6[tt] = this.R6[tt]
-         }
-         return pt
+       isUserInteraction(rr) {
+         return rr.type === OZ.IncrementalSnapshot && (rr.data.source > kZ.Mutation && rr.data.source <= kZ.Input)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L685-L686` → after: `L11214-L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11214-L11219) · [Before (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L685-L686)

```diff
-       serialize(tt) {
-         super.serialize(tt), tt.color = this.color.bUt(), tt.alpha = this.alpha
+       backToNormal() {
+         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
+           type: "BACK_TO_NORMAL"
+         }), this.emitter.emit(tZ.SkipEnd, {
+           speed: this.speedService.state.context.normalSpeed
+         }))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L688-L690` → after: `L11221-L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11221-L11222) · [Before (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L688-L690)

```diff
-       static Parse(tt, pt) {
-         const ht = new Tt(tt.name, pt);
-         return ht.color = At.c.FromArray(tt.color), ht.alpha = tt.alpha, ht
+       warnNodeNotFound(rr, Wr) {
+         this.warn(`Node with id '${Wr}' not found. `, rr)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L692-L696` → after: `L11224-L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11224-L11225) · [Before (L692-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L692-L696)

```diff
-     }
-     Tt.ForceGLSL = !1;
-     class Ot extends Gt.c {
-       constructor(tt, pt) {
-         super(tt, pt), this.intersectionThreshold = pt.intersectionThreshold
+       warnCanvasMutationFailed(rr, Wr) {
+         this.warn("Has error on canvas update", Wr, "canvas mutation:", rr)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L698-L699` → after: `L11227-L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11227-L11228) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L698-L699)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       debugNodeNotFound(rr, Wr) {
+         this.debug(`Node with id '${Wr}' not found. `, rr)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L701-L746` → after: `L11230-L11239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11230-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11230-L11239) · [Before (L701-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L701-L746)

```diff
-     }
-     let rt = !1;
- 
-     function ft() {
-       rt || (rt = !0, Ut.b._LinesMeshParser = (tt, pt) => Tt.Parse(tt, pt))
-     }(Lt = Tt.prototype).enableEdgesRendering ?? (Lt.enableEdgesRendering = (0, mt.j)("LinesMesh", "enableEdgesRendering")), (Rt = Ot.prototype).enableEdgesRendering ?? (Rt.enableEdgesRendering = (0, mt.j)("InstancedLinesMesh", "enableEdgesRendering"))
-   },
-   42956: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => At
-     });
-     var Lt = ht(42964);
-     const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
-       ...tt
-     } : null : tt.clone(pt) : null;
-     class At {
- ... (30 more removed lines; see GitHub link above)
+       warn() {
+         if (this.config.showWarning) {
+           for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+           this.config.logger.warn(gR, ...Wr)
+         }
+       }
+       debug() {
+         if (this.config.showDebug) {
+           for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+           this.config.logger.log(gR, ...Wr)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L750-L838` → after: `L11243-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11243-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/302.js#L11243-L11249) · [Before (L750-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/302.js#L750-L838)

```diff
-   },
-   42119: (tt, pt, ht) => {
-     function Lt() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
-         const pt = 16 * Math.random() | 0;
-         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
-       }))
-     }
-     ht.d(pt, {
-       e: () => Lt
-     })
-   },
-   42964: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Lt
-     });
- ... (73 more removed lines; see GitHub link above)
+     const {
+       addCustomEvent: ER
+     } = kd, {
+       freezePage: BR
+     } = kd, {
+       takeFullSnapshot: NR
+     } = kd
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L2)

```diff
- export const ids = [303, 307];
+ export const ids = [303];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L4)

```diff
-   58e3: (tt, pt, ht) => {
+   41864: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L6)

```diff
-       c: () => bt
+       e: () => Sr,
+       installListedShaderPack: () => nr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L14015` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L9-L21) · [Before (L8-L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L8-L14015)

```diff
-     var Lt = ht(57939),
-       Rt = ht(44821);
-     let At = !1;
- 
-     function bt() {
-       At || (At = !0, Rt.c.prototype._sphericalPolynomialTargetSize = 0, Rt.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(Rt.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Lt.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = tt, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
- ... (13992 more removed lines; see GitHub link above)
+     var mr = or(8783),
+       xr = or(5211),
+       Vr = or(1343),
+       Zr = or(8823),
+       dr = or(5205),
+       Rr = or(5199),
+       gr = or(8866),
+       Xr = or(8858);
+     async function nr(rr) {
+       const Wr = await (0, Zr.loadPageShaderPackCompiler)();
+       if (null === Wr) return {
+         kind: "failed",
+         reason: "compiler"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L14017-L14167` → after: `L23-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L23-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L23-L34) · [Before (L14017-L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L14017-L14167)

```diff
-       "undefined" === typeof fflate && await Rt.Tools.LoadScriptAsync(At.fflateUrl);
-       const bt = {};
-       bt[At.modelFileName] = null;
-       let Ut = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
-       Ut += function(tt) {
-         return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    s … [truncated]
-       }(At);
-       const Gt = {};
-       for (const Lt of tt.meshes) {
-         if (0 === Lt.getTotalVertices()) continue;
-         const tt = Lt,
-           pt = tt.geometry,
-           et = tt.material;
-         if (!et || !pt || ht && !ht(tt)) continue;
-         if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(et.getClassName())) {
-           const ht = "geometries/Geometry_" + pt.uniqueId + ".usda",
- ... (135 more removed lines; see GitHub link above)
+       const or = await Sr(rr, Wr);
+       return "failed" === or.kind ? or : await (0, gr.saveShaderPack)(or.stored, Wr) ? ((0, Rr.e)(), or) : {
+         kind: "failed",
+         reason: "save"
+       }
+     }
+     async function Sr(rr, Wr) {
+       const or = await async function(rr) {
+         let {
+           packId: Wr,
+           sourceHash: or
+         } = rr;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L14169-L14170` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L36-L43) · [Before (L14169-L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L14169-L14170)

```diff
-           if (!tt.getParent()) return tt.getRestMatrix().getTranslation();
-           return tt.getLocalMatrix().getTranslation()
+           const rr = await fetch(`${Vr.clientSideServerUrls.s3Url}/${(0,mr.N)(Wr,or)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!rr.ok) return console.error(`Failed to download shader pack ${Wr} (${rr.status})`), null;
+           const xr = await rr.json();
+           return "object" !== typeof xr || null === xr ? (console.error(`Shader pack ${Wr}'s source isn't an object`), null) : xr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L14172-L14179` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L45) · [Before (L14172-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L14172-L14179)

```diff
-           return Lt.ar.Zero()
-         }
-       }
-       static _ExportMotionData(tt, pt, ht, Lt) {
-         let Rt = "";
-         for (let At = 0; At < pt; At++) {
-           const pt = [];
-           this._CollectFrameValues(tt, At + ht, pt, Lt), Rt += pt.map((tt => tt.toFixed(6))).join(" ") + "\n"
+           return console.error(`Failed to download shader pack ${Wr}`, xr), null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L14181-L14279` → after: `L47-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L47-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L47-L58) · [Before (L14181-L14279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L14181-L14279)

```diff
-         return Rt
-       }
-       static _CollectFrameValues(tt, pt, ht, Lt) {
-         for (const Rt of tt)
-           if (!this._IsEndSite(Rt)) {
-             if (Rt.hasPositionChannels) {
-               const tt = this._GetPositionAtFrameIndex(Rt.positionKeys, pt);
-               ht.push(tt.x, tt.y, tt.z)
-             }
-             if (Rt.hasRotationChannels) {
-               const tt = this._GetRotationAtFrameIndex(Rt.rotationKeys, pt),
-                 Lt = this._QuaternionToEuler(tt);
-               ht.push(Lt.z, Lt.x, Lt.y)
-             }
-             Rt.children.length > 0 && this._CollectFrameValues(Rt.children, pt, ht, Lt)
-           }
- ... (83 more removed lines; see GitHub link above)
+       }(rr);
+       if (null === or) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: Zr,
+         keepCircleShadows: Rr
+       } = or;
+       if (!(0, dr.j)(Zr)) return {
+         kind: "failed",
+         reason: "apiVersion"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L14281-L14283` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L60-L63) · [Before (L14281-L14283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L14281-L14283)

```diff
-       const ht = pt.indexOf(":");
-       if (-1 === ht) return {
-         name: pt
+       const nr = (0, xr.p)(or.files);
+       if ("string" === typeof nr) return console.error(`A listed shader pack breaks the pack rules: ${nr}`), {
+         kind: "failed",
+         reason: "invalid"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L14285-L14286` → after: `L65-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L65-L75) · [Before (L14285-L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L14285-L14286)

```diff
-       if (-1 !== pt.indexOf(":", ht + 1)) return {
-         name: pt
+       const Sr = await (0, Xr.g)(Wr, nr, !1);
+       if (!1 === (null === Sr || void 0 === Sr ? void 0 : Sr.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const Er = {
+         manifest: (0, mr.p)(rr, {
+           apiVersion: Zr,
+           keepCircleShadows: Rr
+         }),
+         files: nr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L14328-L16098` → after: `L78-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L78-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/303.js#L78-L81) · [Before (L14328-L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/303.js#L14328-L16098)

```diff
-         number: xb(tt?.number)
-       }
-     }
-     class Vb {
-       constructor(tt) {
-         if (this.o = tt, this._o = tt.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
-       }
-       toString(tt) {
-         if (!Number.isFinite(tt)) throw new Error(`Cannot format non-finite number: ${tt}`);
-         const pt = this._o,
-           ht = this._clampInt(pt.maxDecimalsCap ?? 15, 0, 20),
-           Lt = pt.trimTrailingZeros ?? !0,
-           Rt = pt.snapNearZero ?? !0,
-           At = pt.zeroThreshold ?? pt.eps,
-           bt = 1 / pt.eps;
-         let Ut, Gt = Math.round(tt * bt) / bt;
- ... (1755 more removed lines; see GitHub link above)
+         kind: "loaded",
+         stored: (0, gr.toStoredShaderPack)(Er, Sr, {
+           packId: rr.packId,
+           sourceHash: rr.sourceHash
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L6` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/304.js#L5-L24) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L6)

```diff
-   41251: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt
+   41873: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       FirebaseError: () => mr.d,
+       SDK_VERSION: () => mr.g,
+       _DEFAULT_ENTRY_NAME: () => mr.i,
+       ZY: () => mr.j,
+       _addOrOverwriteComponent: () => mr.l,
+       _apps: () => mr.m,
+       _clearComponents: () => mr.q,
+       _components: () => mr.u,
+       _getProvider: () => mr.y,
+       _registerComponent: () => mr.z,
+       _removeServiceInstance: () => mr.A,
+       deleteApp: () => mr.C,
+       getApp: () => mr.I,
+       getApps: () => mr.F,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L8-L2917` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/304.js#L26-L27) · [Before (L8-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/304.js#L8-L2917)

```diff
-     var Lt = ht(41258);
-     class Rt {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     Rt.Instances = [], Rt.OnEnginesDisposedObservable = new Lt.c, Rt._LastCreatedScene = null, Rt.UseFallbackTexture = !0, Rt.FallbackTexture = ""
-   },
-   41246: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Lt
-     });
-     class Lt {
- ... (2894 more removed lines; see GitHub link above)
+     var mr = or(41880);
+     (0, mr.S)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   41329: (tt, pt, ht) => {
+   41886: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L6-L9` → after: `L7-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L7-L30) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L9)

```diff
-       c: () => mt,
-       e: () => Tt,
-       g: () => ft,
-       h: () => Ot
+       C: () => nr,
+       D: () => Xr,
+       G: () => Sr,
+       J: () => vr,
+       N: () => Br,
+       Q: () => Ur,
+       S: () => ar,
+       T: () => Dr,
+       U: () => pr,
+       Y: () => Nr,
+       Z: () => zr,
+       _: () => wr,
+       bb: () => fr,
+       cb: () => Kr,
+       d: () => Er,
+       f: () => Qr,
+ ... (8 more added lines; see GitHub link above)
```
